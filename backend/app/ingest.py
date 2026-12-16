import traceback

from uuid import uuid4
from hashlib import sha256

from qdrant_client import models

from .config import settings
from .store import db, graph, vectors, encoder
from .documents import process_document
from .extract import extract_legal_information, normalize


def entity_key(case_id, name, entity_type):

    value = f"{case_id}:{entity_type}:{normalize(name)}"

    return sha256(value.encode()).hexdigest()


def document_filter(case_id, document_id):

    return models.Filter(
        must=[
            models.FieldCondition(
                key="case",
                match=models.MatchValue(value=case_id)
            ),
            models.FieldCondition(
                key="doc",
                match=models.MatchValue(value=document_id)
            )
        ]
    )


def cleanup_document(case_id, document_id):

    vectors().delete(
        collection_name=settings.QDRANT_COLLECTION,
        points_selector=models.FilterSelector(
            filter=document_filter(case_id, document_id)
        ),
        wait=True
    )

    with graph() as driver:

        driver.execute_query("""
            MATCH (a:Entity {case:$case})
            -[r:EVIDENCE]->
            (b:Entity {case:$case})
            WHERE r.doc = $doc
            DELETE r
        """, case=case_id, doc=document_id)

        driver.execute_query("""
            MATCH (n:Entity {case:$case})
            WHERE NOT (n)--()
            DELETE n
        """, case=case_id)


def ingest(case_id, document_id, filename, data):

    stage = "Document extraction"

    try:

        print(f"[INGEST] Processing {filename}", flush=True)

        processed = process_document(filename, data)

        chunks = processed["chunks"]

        print(
            f"[INGEST] Extracted {len(chunks)} chunks",
            flush=True
        )

        stage = "Embedding generation"

        embeddings = encoder().encode(
            [chunk.text for chunk in chunks],
            normalize_embeddings=True,
            batch_size=16
        )

        print("[INGEST] Embeddings generated", flush=True)

        entity_keys = set()

        for chunk, embedding in zip(chunks, embeddings):

            chunk_id = str(uuid4())

            stage = f"Gemini entity extraction - chunk {chunk.index}"

            print(f"[INGEST] {stage}", flush=True)

            extracted = extract_legal_information(
                chunk.text
            )

            entity_map = {}

            stage = "Neo4j graph construction"

            with graph() as driver:

                for entity in extracted.entities:

                    key = entity_key(
                        case_id,
                        entity.name,
                        entity.type
                    )

                    entity_keys.add(key)

                    entity_map[
                        normalize(entity.name)
                    ] = key

                    driver.execute_query("""
                        MERGE (n:Entity {key:$key})
                        SET n.name = $name,
                            n.type = $type,
                            n.case = $case
                    """,
                        key=key,
                        name=entity.name,
                        type=entity.type,
                        case=case_id
                    )

                for relation in extracted.relationships:

                    source = entity_map.get(
                        normalize(relation.source)
                    )

                    target = entity_map.get(
                        normalize(relation.target)
                    )

                    if not source or not target:
                        continue

                    driver.execute_query("""
                        MATCH (a:Entity {key:$source})
                        MATCH (b:Entity {key:$target})

                        MERGE (a)-[r:EVIDENCE {
                            doc:$doc,
                            chunk:$chunk,
                            type:$type
                        }]->(b)

                        SET r.text = $text,
                            r.page = $page,
                            r.name = $name
                    """,
                        source=source,
                        target=target,
                        doc=document_id,
                        chunk=chunk_id,
                        type=relation.type,
                        text=relation.evidence,
                        page=chunk.page,
                        name=filename
                    )

            stage = "Qdrant vector indexing"

            vectors().upsert(
                collection_name=settings.QDRANT_COLLECTION,
                points=[
                    models.PointStruct(
                        id=chunk_id,
                        vector=embedding.tolist(),
                        payload={
                            "case": case_id,
                            "doc": document_id,
                            "name": filename,
                            "page": chunk.page,
                            "text": chunk.text,
                            "entities": list(entity_map.values())
                        }
                    )
                ],
                wait=True
            )

        stage = "PostgreSQL document update"

        with db() as connection:

            connection.execute("""
                UPDATE documents
                SET status = 'ready',
                    error = NULL,
                    file_hash = %s,
                    page_count = %s,
                    chunk_count = %s,
                    entity_count = %s
                WHERE id = %s
            """, (
                processed["file_hash"],
                processed["page_count"],
                processed["chunk_count"],
                len(entity_keys),
                document_id
            ))

        print(
            f"[SUCCESS] {filename} indexed successfully",
            flush=True
        )

    except Exception as exc:

        error_message = (
            f"{stage}: {type(exc).__name__}: {str(exc)}"
        )

        if settings.GEMINI_API_KEY:
            error_message = error_message.replace(
                settings.GEMINI_API_KEY,
                "[REDACTED]"
            )

        print(f"[INGEST ERROR] {error_message}", flush=True)

        traceback.print_exc()

        try:
            cleanup_document(case_id, document_id)

        except Exception as cleanup_error:

            print(
                f"[CLEANUP ERROR] {type(cleanup_error).__name__}",
                flush=True
            )

        with db() as connection:

            connection.execute("""
                UPDATE documents
                SET status = 'failed',
                    error = %s
                WHERE id = %s
            """, (
                error_message[:2000],
                document_id
            ))

        raise