import logging

from pathlib import Path
from uuid import uuid4
from contextlib import asynccontextmanager

from dotenv import load_dotenv

load_dotenv(
    Path(__file__).resolve().parents[1] / ".env"
)

from fastapi import (
    FastAPI,
    UploadFile,
    BackgroundTasks,
    HTTPException,
    Depends
)

from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from .config import settings
from .store import db, initialize
from .ingest import ingest
from .retrieve import edges, answer
from .documents import calculate_hash
from .auth import (
    initialize_auth,
    register,
    login,
    current_user
)


logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app):

    initialize()
    initialize_auth()

    with db() as connection:

        connection.execute("""
            CREATE TABLE IF NOT EXISTS research_history (
                id TEXT PRIMARY KEY,
                case_id TEXT REFERENCES cases(id),
                question TEXT NOT NULL,
                answer TEXT NOT NULL,
                mode TEXT NOT NULL,
                created_at TIMESTAMPTZ DEFAULT NOW()
            )
        """)

    yield


app = FastAPI(
    title="LexGraph API",
    description="GraphRAG Legal Discovery Engine",
    version="1.0.0",
    lifespan=lifespan
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.FRONTEND_URL,
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_methods=["*"],
    allow_headers=["*"]
)


class Registration(BaseModel):

    name: str = Field(min_length=2, max_length=100)
    email: str = Field(min_length=5, max_length=254)
    password: str = Field(min_length=8, max_length=128)


class Login(BaseModel):

    email: str
    password: str


class Case(BaseModel):

    name: str = Field(min_length=1, max_length=150)


class Question(BaseModel):

    question: str = Field(
        min_length=3,
        max_length=5000
    )

    mode: str = "graphrag"


def verify_case(case_id, user_id):

    with db() as connection:

        case = connection.execute("""
            SELECT * FROM cases
            WHERE id = %s
            AND owner_id = %s
        """, (
            case_id,
            user_id
        )).fetchone()

    if not case:

        raise HTTPException(
            404,
            "Research workspace not found"
        )

    return case


@app.get("/")
def root():

    return {
        "name": "LexGraph",
        "version": "1.0.0"
    }


@app.get("/health")
def health():

    return {"status": "healthy"}


@app.post("/auth/register", status_code=201)
def register_user(body: Registration):

    return register(
        body.name,
        body.email,
        body.password
    )


@app.post("/auth/login")
def login_user(body: Login):

    return login(
        body.email,
        body.password
    )


@app.get("/auth/me")
def profile(user=Depends(current_user)):

    return user


@app.get("/cases")
def list_cases(user=Depends(current_user)):

    with db() as connection:

        return connection.execute("""
            SELECT c.*,
                (
                    SELECT COUNT(*)
                    FROM documents d
                    WHERE d.case_id = c.id
                ) AS document_count

            FROM cases c

            WHERE c.owner_id = %s

            ORDER BY c.created_at DESC
        """, (user["id"],)).fetchall()


@app.post("/cases", status_code=201)
def create_case(
    body: Case,
    user=Depends(current_user)
):

    case_id = str(uuid4())

    with db() as connection:

        connection.execute("""
            INSERT INTO cases
            (id, name, owner_id)

            VALUES (%s, %s, %s)
        """, (
            case_id,
            body.name,
            user["id"]
        ))

    return {
        "id": case_id,
        "name": body.name
    }


@app.get("/cases/{case_id}/documents")
def documents(
    case_id: str,
    user=Depends(current_user)
):

    verify_case(case_id, user["id"])

    with db() as connection:

        return connection.execute("""
            SELECT * FROM documents
            WHERE case_id = %s
            ORDER BY created_at DESC
        """, (case_id,)).fetchall()


@app.post(
    "/cases/{case_id}/documents",
    status_code=202
)
async def upload(
    case_id: str,
    file: UploadFile,
    tasks: BackgroundTasks,
    user=Depends(current_user)
):

    verify_case(case_id, user["id"])

    filename = Path(
        file.filename or "document"
    ).name

    if Path(filename).suffix.lower() not in (
        ".pdf", ".txt", ".docx"
    ):

        raise HTTPException(
            400,
            "Only PDF, TXT and DOCX are supported"
        )

    limit = settings.MAX_FILE_SIZE_MB * 1024 * 1024

    data = await file.read(limit + 1)

    if not data:

        raise HTTPException(400, "Empty document")

    if len(data) > limit:

        raise HTTPException(413, "File too large")

    file_hash = calculate_hash(data)

    document_id = str(uuid4())

    with db() as connection:

        connection.execute(
            "SELECT pg_advisory_xact_lock(hashtext(%s))",
            (case_id,)
        )

        existing = connection.execute("""
            SELECT id FROM documents

            WHERE case_id = %s
            AND file_hash = %s
            AND status IN ('ready', 'processing')
        """, (
            case_id,
            file_hash
        )).fetchone()

        if existing:

            raise HTTPException(
                409,
                "Document already uploaded"
            )

        connection.execute("""
            INSERT INTO documents
            (id, case_id, name, status, file_hash)

            VALUES (%s, %s, %s, %s, %s)
        """, (
            document_id,
            case_id,
            filename,
            "processing",
            file_hash
        ))

    tasks.add_task(
        ingest,
        case_id,
        document_id,
        filename,
        data
    )

    return {
        "id": document_id,
        "status": "processing"
    }


@app.get("/cases/{case_id}/graph")
def network(
    case_id: str,
    user=Depends(current_user)
):

    verify_case(case_id, user["id"])

    return edges(case_id)


@app.post("/cases/{case_id}/ask")
def ask(
    case_id: str,
    body: Question,
    user=Depends(current_user)
):

    verify_case(case_id, user["id"])

    if body.mode not in (
        "graph", "graphrag", "vector"
    ):

        raise HTTPException(
            400,
            "Invalid retrieval mode"
        )

    try:

        result = answer(
            case_id,
            body.question,
            body.mode
        )

        with db() as connection:

            connection.execute("""
                INSERT INTO research_history
                (id, case_id, question, answer, mode)

                VALUES (%s, %s, %s, %s, %s)
            """, (
                str(uuid4()),
                case_id,
                body.question,
                result["answer"],
                body.mode
            ))

        return result

    except Exception:

        logger.exception("Research request failed")

        raise HTTPException(
            502,
            "Research request failed. Please try again."
        )


@app.get("/cases/{case_id}/history")
def history(
    case_id: str,
    user=Depends(current_user)
):

    verify_case(case_id, user["id"])

    with db() as connection:

        return connection.execute("""
            SELECT * FROM research_history
            WHERE case_id = %s
            ORDER BY created_at DESC
            LIMIT 100
        """, (case_id,)).fetchall()