import psycopg

from psycopg.rows import dict_row
from neo4j import GraphDatabase
from qdrant_client import QdrantClient, models
from sentence_transformers import SentenceTransformer
from functools import lru_cache

from .config import settings


def db():
    return psycopg.connect(
        settings.DATABASE_URL,
        row_factory=dict_row,
        connect_timeout=10
    )


def graph():
    return GraphDatabase.driver(
        settings.NEO4J_URI,
        auth=(
            settings.NEO4J_USER,
            settings.NEO4J_PASSWORD
        )
    )


@lru_cache
def encoder():
    return SentenceTransformer(
        settings.EMBEDDING_MODEL
    )


@lru_cache
def vectors():
    return QdrantClient(
        url=settings.QDRANT_URL,
        api_key=settings.QDRANT_API_KEY or None,
        timeout=30
    )


def initialize():

    with db() as connection:

        connection.execute("""
            CREATE TABLE IF NOT EXISTS cases (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL
            )
        """)

        connection.execute("""
            CREATE TABLE IF NOT EXISTS documents (
                id TEXT PRIMARY KEY,
                case_id TEXT REFERENCES cases(id),
                name TEXT,
                status TEXT,
                error TEXT
            )
        """)

        connection.execute("""
            ALTER TABLE cases
            ADD COLUMN IF NOT EXISTS created_at
            TIMESTAMPTZ DEFAULT NOW()
        """)

        connection.execute("""
            ALTER TABLE documents
            ADD COLUMN IF NOT EXISTS created_at
            TIMESTAMPTZ DEFAULT NOW()
        """)

        connection.execute("""
            ALTER TABLE documents
            ADD COLUMN IF NOT EXISTS error TEXT
        """)

        connection.execute("""
            ALTER TABLE documents
            ADD COLUMN IF NOT EXISTS file_hash TEXT
        """)

        connection.execute("""
            ALTER TABLE documents
            ADD COLUMN IF NOT EXISTS page_count
            INTEGER DEFAULT 0
        """)

        connection.execute("""
            ALTER TABLE documents
            ADD COLUMN IF NOT EXISTS chunk_count
            INTEGER DEFAULT 0
        """)

        connection.execute("""
            ALTER TABLE documents
            ADD COLUMN IF NOT EXISTS entity_count
            INTEGER DEFAULT 0
        """)

        connection.execute("""
            CREATE INDEX IF NOT EXISTS
            idx_documents_case
            ON documents(case_id)
        """)

        connection.execute("""
            CREATE INDEX IF NOT EXISTS
            idx_documents_status
            ON documents(status)
        """)

    with graph() as driver:

        driver.verify_connectivity()

        driver.execute_query("""
            CREATE CONSTRAINT entity_key IF NOT EXISTS
            FOR (n:Entity)
            REQUIRE n.key IS UNIQUE
        """)

        driver.execute_query("""
            CREATE INDEX entity_case IF NOT EXISTS
            FOR (n:Entity)
            ON (n.case)
        """)

    client = vectors()

    if not client.collection_exists(
        settings.QDRANT_COLLECTION
    ):

        client.create_collection(
            collection_name=settings.QDRANT_COLLECTION,
            vectors_config=models.VectorParams(
                size=settings.EMBEDDING_DIMENSION,
                distance=models.Distance.COSINE
            )
        )

    for field in ["case", "doc"]:

        client.create_payload_index(
            collection_name=settings.QDRANT_COLLECTION,
            field_name=field,
            field_schema=models.PayloadSchemaType.KEYWORD
        )