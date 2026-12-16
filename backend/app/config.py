from pathlib import Path
from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parents[1]


class Settings(BaseSettings):

    APP_NAME: str = "LexGraph"
    APP_ENV: str = "development"

    DATABASE_URL: str = (
        "postgresql://postgres:lexgraph@localhost:5432/lexgraph"
    )

    NEO4J_URI: str = "bolt://localhost:7687"
    NEO4J_USER: str = "neo4j"
    NEO4J_PASSWORD: str = "lexgraph123"

    QDRANT_URL: str = "http://localhost:6333"
    QDRANT_API_KEY: str = ""
    QDRANT_COLLECTION: str = "evidence"

    EMBEDDING_MODEL: str = "all-MiniLM-L6-v2"
    EMBEDDING_DIMENSION: int = 384

    GEMINI_API_KEY: str = ""
    GEMINI_MODEL: str = "gemini-3.5-flash-lite"

    FRONTEND_URL: str = "http://localhost:5173"

    MAX_FILE_SIZE_MB: int = 25
    CHUNK_SIZE: int = 350
    CHUNK_OVERLAP: int = 50

    VECTOR_TOP_K: int = 8
    GRAPH_MAX_HOPS: int = 3

    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )


@lru_cache
def get_settings():
    return Settings()


settings = get_settings()