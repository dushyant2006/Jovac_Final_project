from typing import Literal
from pydantic import BaseModel, Field


EntityType = Literal[
    "CASE",
    "COURT",
    "ACT",
    "SECTION",
    "PERSON",
    "ORGANIZATION",
    "LEGAL_CONCEPT",
    "DATE"
]


RelationshipType = Literal[
    "CITES",
    "APPLIES",
    "INTERPRETS",
    "OVERRULES",
    "DISTINGUISHES",
    "DECIDED_BY",
    "PARTY_TO",
    "PART_OF",
    "MENTIONS",
    "RELATED_TO"
]


class LegalEntity(BaseModel):

    name: str = Field(min_length=1)
    type: EntityType
    evidence: str


class LegalRelationship(BaseModel):

    source: str
    target: str
    type: RelationshipType
    evidence: str


class ExtractionResult(BaseModel):

    entities: list[LegalEntity] = Field(
        default_factory=list
    )

    relationships: list[LegalRelationship] = Field(
        default_factory=list
    )


class ResearchQuery(BaseModel):

    question: str = Field(
        min_length=3,
        max_length=5000
    )

    mode: Literal[
        "graphrag",
        "vector"
    ] = "graphrag"


class Citation(BaseModel):

    id: str
    document_id: str
    document_name: str
    page: int
    text: str


class ResearchAnswer(BaseModel):

    answer: str

    citations: list[Citation] = Field(
        default_factory=list
    )

    related_entities: list[dict] = Field(
        default_factory=list
    )

    insufficient_evidence: bool = False