import re


def validate_citations(answer, evidence):

    evidence_map = {
        item["id"]: item
        for item in evidence
    }

    referenced_ids = re.findall(
        r"\[(E\d+)\]",
        answer
    )

    valid_ids = []
    invalid_ids = []

    for citation_id in referenced_ids:

        if citation_id in evidence_map:

            if citation_id not in valid_ids:
                valid_ids.append(citation_id)

        else:

            if citation_id not in invalid_ids:
                invalid_ids.append(citation_id)

    return {
        "valid": not invalid_ids and bool(valid_ids),

        "citations": [
            evidence_map[citation_id]
            for citation_id in valid_ids
        ],

        "invalid_ids": invalid_ids
    }


def build_evidence_context(evidence):

    sections = []

    for item in evidence:

        sections.append(
            f"[{item['id']}]\n"
            f"Document: {item['document_name']}\n"
            f"Page: {item['page']}\n"
            f"Evidence: {item['text']}"
        )

    return "\n\n".join(sections)