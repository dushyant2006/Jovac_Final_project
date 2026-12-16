# LexGraph

### GraphRAG Legal Discovery Engine

**Connecting Documents. Discovering Relationships. Delivering Evidence.**

LexGraph is an intelligent legal research platform that combines knowledge graphs, semantic search and generative AI to transform complex legal documents into interconnected, searchable knowledge.

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![Neo4j](https://img.shields.io/badge/Neo4j-008CC1?style=for-the-badge&logo=neo4j&logoColor=white)
![Qdrant](https://img.shields.io/badge/Qdrant-DC244C?style=for-the-badge)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

---

**JOVAC Final Assignment | GLA University, Mathura**

**Project Mentor:** Mr. Preshit Desai

**Academic Session:** 2026–2027

---

## About LexGraph

Legal research involves navigating extensive court judgments, statutory provisions, contracts and supporting documents. Traditional search systems often struggle to identify meaningful relationships between these sources.

LexGraph addresses this problem through **Graph Retrieval-Augmented Generation (GraphRAG)**, combining semantic vector search with knowledge graph traversal to retrieve relevant evidence and generate contextual legal research responses.

Rather than treating documents as isolated pieces of information, LexGraph represents legal knowledge as a connected network of cases, courts, laws, individuals and organizations.

## Key Features

| Feature | Description |
|---|---|
| Document Intelligence | Process legal documents in PDF, DOCX and TXT formats. |
| Semantic Search | Retrieve relevant information based on meaning rather than keywords alone. |
| Legal Entity Extraction | Identify cases, courts, acts, sections, persons and organizations. |
| Knowledge Graph | Discover meaningful relationships between legal entities. |
| Hybrid GraphRAG | Combine vector retrieval with multi-hop graph traversal. |
| AI Research Assistant | Generate contextual responses using Google Gemini. |
| Evidence Citations | Trace generated responses to supporting document passages. |
| Interactive Graph Explorer | Visually explore legal entities and their connections. |
| Research Workspaces | Organize documents and queries within dedicated workspaces. |
| User Authentication | JWT-based authentication and workspace-level access control. |
| Research History | Access previously generated research responses. |

## System Architecture

```mermaid
flowchart TD
    A[React Research Dashboard] --> B[FastAPI Backend]

    B --> C[Authentication and Workspace Management]
    C --> D[(PostgreSQL)]

    B --> E[Document Ingestion]
    E --> F[Text Extraction and Chunking]

    F --> G[MiniLM Embedding Model]
    F --> H[Gemini Knowledge Extraction]

    G --> I[(Qdrant Vector Database)]
    H --> J[(Neo4j Knowledge Graph)]

    B --> K[Research Query]
    K --> L[Hybrid GraphRAG Engine]

    I --> L
    J --> L

    L --> M[Evidence Ranking]
    M --> N[Context Construction]
    N --> O[Gemini Answer Generation]
    O --> P[Response with Citations]
    P --> A
```

## How It Works

### 01 — Document Ingestion

Users upload legal documents into a research workspace. The system extracts textual content and divides it into smaller, overlapping chunks.

### 02 — Semantic Embedding

The `all-MiniLM-L6-v2` model converts document chunks into 384-dimensional vector embeddings, which are indexed in Qdrant for semantic similarity search.

### 03 — Knowledge Extraction

Google Gemini identifies legal entities and relationships from the extracted document content.

### 04 — Graph Construction

Neo4j stores extracted entities as nodes and their relationships as edges, forming an interconnected legal knowledge graph.

### 05 — Hybrid Retrieval

When a research question is submitted, LexGraph combines vector similarity search with graph traversal to discover relevant passages and connected legal evidence.

### 06 — Answer Generation

Retrieved evidence is ranked and supplied to Gemini, which generates a contextual response accompanied by supporting citations.

## Legal Knowledge Graph

```mermaid
graph LR
    A[Legal Case] -->|DECIDED_BY| B[Court]
    C[Person] -->|PARTY_TO| A
    D[Organization] -->|PARTY_TO| A
    A -->|APPLIES| E[Legal Section]
    E -->|PART_OF| F[Statutory Act]
    A -->|CITES| G[Previous Judgment]
    A -->|INTERPRETS| E
```

### Supported Entities

`CASE` · `COURT` · `ACT` · `SECTION` · `PERSON` · `ORGANIZATION` · `LEGAL_CONCEPT` · `DATE`

### Supported Relationships

`CITES` · `APPLIES` · `INTERPRETS` · `OVERRULES` · `DISTINGUISHES` · `DECIDED_BY` · `PARTY_TO` · `PART_OF` · `MENTIONS` · `RELATED_TO`

## Traditional RAG vs GraphRAG

| Capability | Traditional RAG | LexGraph |
|---|---|---|
| Semantic retrieval | Supported | Supported |
| Vector embeddings | Supported | Supported |
| Knowledge graph integration | Not inherent | Supported |
| Explicit entity relationships | Limited | Supported |
| Multi-hop retrieval | Not inherent | Supported |
| Connected evidence discovery | Limited | Supported |
| Interactive graph visualization | Not inherent | Supported |
| Evidence-based generation | Supported | Supported |

LexGraph extends conventional RAG by incorporating structured relationships alongside semantic similarity, enabling a more connected approach to information retrieval.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, CSS |
| Backend | Python, FastAPI, Uvicorn |
| Generative AI | Google Gemini |
| Embedding Model | Sentence Transformers, all-MiniLM-L6-v2 |
| Vector Database | Qdrant |
| Graph Database | Neo4j |
| Relational Database | PostgreSQL |
| Graph Visualization | Cytoscape.js |
| Document Processing | PyMuPDF, Python-docx |
| Authentication | JWT, Argon2 |
| Infrastructure | Docker, Docker Compose |

## Project Structure

```text
LexGraph/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── auth.py
│   │   ├── store.py
│   │   ├── documents.py
│   │   ├── ingest.py
│   │   ├── extract.py
│   │   ├── retrieve.py
│   │   ├── llm.py
│   │   ├── schemas.py
│   │   ├── citations.py
│   │   └── evaluation.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── index.html
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.12 or compatible newer version
- Node.js and npm
- Docker Desktop
- Git
- Google Gemini API key

### Clone the Repository

```bash
git clone https://github.com/dushyant2006/Jovac_Final_project.git
cd Jovac_Final_project
```

### Start Database Services

```bash
docker compose up -d
```

### Backend Setup

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Configure the environment variables inside `backend/.env`.

```env
APP_NAME=LexGraph
APP_ENV=development

GEMINI_API_KEY=YOUR_API_KEY
GEMINI_MODEL=gemini-3.5-flash-lite

DATABASE_URL=YOUR_DATABASE_CONNECTION_STRING

NEO4J_URI=bolt://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=YOUR_PASSWORD

QDRANT_URL=http://localhost:6333
QDRANT_API_KEY=
QDRANT_COLLECTION=evidence

EMBEDDING_MODEL=all-MiniLM-L6-v2
EMBEDDING_DIMENSION=384

FRONTEND_URL=http://localhost:5173
JWT_SECRET=YOUR_SECURE_RANDOM_SECRET
```

Ensure database credentials and ports match the Docker Compose configuration.

Generate a secure JWT secret:

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

Start the backend:

```bash
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

### Frontend Setup

Open a separate terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

### Local Services

| Service | Address |
|---|---|
| LexGraph Application | http://localhost:5173 |
| Backend API | http://127.0.0.1:8000 |
| Swagger API Documentation | http://127.0.0.1:8000/docs |
| Neo4j Browser | http://localhost:7474 |
| Qdrant Dashboard | http://localhost:6333/dashboard |

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Application health check |
| POST | `/auth/register` | User registration |
| POST | `/auth/login` | User authentication |
| GET | `/auth/me` | Current user information |
| GET | `/cases` | Retrieve research workspaces |
| POST | `/cases` | Create a research workspace |
| GET | `/cases/{id}/documents` | Retrieve documents |
| POST | `/cases/{id}/documents` | Upload a document |
| GET | `/cases/{id}/graph` | Retrieve knowledge graph |
| POST | `/cases/{id}/ask` | Submit a research query |
| GET | `/cases/{id}/history` | Retrieve research history |

## Retrieval Evaluation

LexGraph includes standard information retrieval evaluation utilities.

| Metric | Purpose |
|---|---|
| Precision@K | Measures the relevance of retrieved results. |
| Recall@K | Measures the coverage of relevant evidence. |
| F1 Score | Balances retrieval precision and recall. |
| Reciprocal Rank | Measures the ranking position of the first relevant result. |

## Applications

- Legal document analysis
- Judicial precedent discovery
- Statutory provision identification
- Contract and compliance research
- Evidence-based question answering
- Investigation document analysis
- Academic legal research
- Legal knowledge management

## Security and Responsible AI

LexGraph incorporates JWT-based authentication, Argon2 password hashing and workspace-level access controls.

API keys and database credentials are managed through environment variables and should never be committed to the repository.

The application is intended for academic research using public or fictional legal documents. Document content is processed through an external generative AI service. Generated responses should be independently verified against their original sources.

LexGraph is a legal research assistance platform, not a substitute for professional legal advice.

---

## Project Team

**JOVAC Final Assignment — GLA University, Mathura**

| Team Member |
|---|
| Dushyant Sharma |
| Dhruv Kaushik |
| Divyanshu Bansal |
| Divyansh Veer Singh |

### Project Mentor

**Mr. Preshit Desai**

GLA University, Mathura

## Acknowledgement

We express our sincere gratitude to Mr. Preshit Desai for his valuable guidance, encouragement and support throughout the development of LexGraph.

We also thank GLA University for providing the opportunity to apply our knowledge of artificial intelligence, natural language processing, knowledge graphs and full-stack development through the JOVAC program.

---

### LexGraph

**Discover legal knowledge beyond keywords.**

Built with Artificial Intelligence, Knowledge Graphs and Modern Web Technologies.

**GLA University | JOVAC 2026–2027**
