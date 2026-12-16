
<div align="center">

  <img src="assets/gla-logo.png" alt="GLA University" width="260"/>

  <br/>

  <img src="https://capsule-render.vercel.app/api?type=rect&color=274C3D&height=160&section=header&text=LexGraph&fontSize=65&fontColor=FFFFFF&animation=fadeIn&desc=GraphRAG%20Legal%20Discovery%20Engine&descSize=19&descAlignY=80" width="100%"/>

  ### Discover legal knowledge beyond keywords.

  **Connecting Documents · Discovering Relationships · Delivering Evidence**

  ![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
  ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
  ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
  ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)

  ![Neo4j](https://img.shields.io/badge/Neo4j-008CC1?style=for-the-badge&logo=neo4j&logoColor=white)
  ![Qdrant](https://img.shields.io/badge/Qdrant-DC244C?style=for-the-badge)
  ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
  ![Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)
  ![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

  <br/>

  ![Academic Project](https://img.shields.io/badge/Academic_Project-JOVAC-274C3D?style=flat-square)
  ![University](https://img.shields.io/badge/GLA-University-DAA520?style=flat-square)
  ![Session](https://img.shields.io/badge/Session-2026--2027-274C3D?style=flat-square)

  **JOVAC Final Assignment — GLA University, Mathura**

  Under the guidance of **Mr. Preshit Desai**

  [Overview](#-overview) ·
  [Features](#-key-features) ·
  [Architecture](#-system-architecture) ·
  [Installation](#-getting-started) ·
  [Team](#-project-team)

</div>

---

## 📖 Overview

**LexGraph** is an intelligent legal discovery engine built on
Graph Retrieval-Augmented Generation (GraphRAG).

It transforms unstructured legal documents into interconnected
knowledge by combining semantic vector retrieval, knowledge graph
traversal and generative artificial intelligence.

Unlike traditional keyword-based search, LexGraph enables users
to discover meaningful relationships between legal cases, courts,
statutory provisions, individuals and organizations.

The platform provides a unified research environment where users
can upload legal documents, explore connected legal entities and
generate contextual responses supported by retrieved evidence.

> **From isolated documents to connected legal intelligence.**

---

## 🎯 Problem Statement

Legal research often requires extensive manual analysis of court
judgments, contracts, statutory provisions and supporting documents.

Traditional research systems face challenges such as:

- Time-consuming document analysis.
- Limited contextual understanding.
- Difficulty discovering relationships between legal entities.
- Fragmented information across multiple documents.
- Difficulty tracing AI-generated conclusions to supporting evidence.

LexGraph addresses these challenges by combining the strengths of
semantic retrieval and structured knowledge representation.

---

## ✨ Key Features

<table>
<tr>
<td width="50%">

### 📄 Document Intelligence

Upload and process legal documents in PDF, DOCX and TXT formats
through an automated ingestion pipeline.

</td>
<td width="50%">

### 🔍 Semantic Search

Retrieve relevant legal information based on contextual meaning
rather than keyword matching alone.

</td>
</tr>

<tr>
<td>

### 🧠 Hybrid GraphRAG

Combine vector similarity search with knowledge graph traversal
to discover connected legal evidence.

</td>
<td>

### 🕸️ Knowledge Graph

Automatically identify and visualize relationships between legal
cases, courts, organizations and statutory provisions.

</td>
</tr>

<tr>
<td>

### 🤖 AI Research Assistant

Generate contextual legal research responses using Google Gemini
and retrieved document evidence.

</td>
<td>

### 📑 Evidence Citations

Connect generated responses with supporting document passages
for improved traceability.

</td>
</tr>

<tr>
<td>

### 📁 Research Workspaces

Organize documents, legal research and previous queries within
dedicated case-specific workspaces.

</td>
<td>

### 🔐 Authentication

JWT-based authentication, Argon2 password hashing and
workspace-level access controls.

</td>
</tr>
</table>

---

## 🏗 System Architecture

```mermaid
flowchart TD
    U[User] --> F[React Research Dashboard]
    F --> API[FastAPI Backend]

    API --> AUTH[Authentication and Workspaces]
    AUTH --> PG[(PostgreSQL)]

    API --> DOC[Document Ingestion]
    DOC --> CHUNK[Text Extraction and Chunking]

    CHUNK --> EMB[MiniLM Embeddings]
    CHUNK --> EXT[Gemini Knowledge Extraction]

    EMB --> QD[(Qdrant)]
    EXT --> NEO[(Neo4j)]

    API --> QUERY[Research Query]
    QUERY --> RET[Hybrid GraphRAG Engine]

    QD --> RET
    NEO --> RET

    RET --> RANK[Evidence Ranking]
    RANK --> CTX[Context Construction]
    CTX --> LLM[Gemini LLM]
    LLM --> ANS[Answer with Evidence Citations]
    ANS --> F

    classDef primary fill:#274C3D,color:#fff,stroke:#274C3D
    classDef database fill:#E8F0EA,color:#274C3D,stroke:#52796F
    classDef process fill:#F5F2E9,color:#333,stroke:#B8B4A5

    class F,API,RET,LLM primary
    class PG,QD,NEO database
    class DOC,CHUNK,EMB,EXT,RANK,CTX,ANS process
```

---

## ⚙️ How LexGraph Works

| Stage | Process | Description |
|:---:|---|---|
| 01 | Document Ingestion | Extract textual content from uploaded legal documents. |
| 02 | Text Chunking | Divide extracted text into smaller overlapping chunks. |
| 03 | Embedding Generation | Generate 384-dimensional vectors using MiniLM. |
| 04 | Entity Extraction | Identify legal entities and relationships using Gemini. |
| 05 | Knowledge Graph | Store interconnected legal entities in Neo4j. |
| 06 | Vector Retrieval | Retrieve semantically relevant passages from Qdrant. |
| 07 | Graph Retrieval | Discover connected evidence through graph traversal. |
| 08 | Context Construction | Rank and combine retrieved evidence. |
| 09 | Answer Generation | Generate contextual responses using Gemini. |
| 10 | Evidence Visualization | Display supporting citations and interactive graphs. |

### Document Processing Pipeline

```mermaid
flowchart LR
    A[Legal Documents] --> B[Text Extraction]
    B --> C[Chunking]
    C --> D[Embeddings]
    C --> E[Entity Extraction]
    D --> F[(Qdrant)]
    E --> G[(Neo4j)]

    classDef green fill:#274C3D,color:white,stroke:#274C3D
    class A,F,G green
```

### Research Query Pipeline

```mermaid
flowchart LR
    A[User Question] --> B[Query Embedding]
    B --> C[Vector Search]
    C --> D[Graph Traversal]
    D --> E[Evidence Ranking]
    E --> F[Gemini LLM]
    F --> G[Cited Response]

    classDef green fill:#274C3D,color:white,stroke:#274C3D
    class A,F,G green
```

---

## 🕸️ Legal Knowledge Graph

LexGraph represents legal information through interconnected
entities and semantic relationships.

```mermaid
graph TD
    A[Meera Sharma v. Northstar Technologies]
    B[Meera Sharma]
    C[Northstar Technologies]
    D[High Court of Delhi]
    E[Section 73]
    F[Indian Contract Act 1872]
    G[Rao v. Meridian Systems]

    B -->|PARTY_TO| A
    C -->|PARTY_TO| A
    A -->|DECIDED_BY| D
    A -->|APPLIES| E
    A -->|CITES| G
    G -->|INTERPRETS| E
    E -->|PART_OF| F

    classDef person fill:#DCE9F5,color:#234,stroke:#648CB4
    classDef legal fill:#F5E8C8,color:#654,stroke:#C7A55B
    classDef case fill:#274C3D,color:white,stroke:#274C3D

    class A,G case
    class B,C person
    class D,E,F legal
```

*Illustrative graph based on fictional legal demonstration data.*

### Supported Entity Types

| Entity | Representation |
|---|---|
| `CASE` | Judicial cases and judgments |
| `COURT` | Judicial institutions |
| `ACT` | Statutory legislation |
| `SECTION` | Legal provisions |
| `PERSON` | Individuals involved in legal matters |
| `ORGANIZATION` | Companies and institutions |
| `LEGAL_CONCEPT` | Legal principles |
| `DATE` | Relevant dates |

### Supported Relationships

`CITES` · `APPLIES` · `INTERPRETS` · `OVERRULES` ·
`DISTINGUISHES` · `DECIDED_BY` · `PARTY_TO` ·
`PART_OF` · `MENTIONS` · `RELATED_TO`

---

## ⚖️ Conventional RAG vs GraphRAG

| Capability | Conventional RAG | LexGraph |
|---|:---:|:---:|
| Semantic Search | ✅ | ✅ |
| Vector Embeddings | ✅ | ✅ |
| Contextual Generation | ✅ | ✅ |
| Knowledge Graph Integration | Not inherent | ✅ |
| Explicit Entity Relationships | Limited | ✅ |
| Multi-hop Retrieval | Not inherent | ✅ |
| Connected Evidence Discovery | Limited | ✅ |
| Interactive Graph Visualization | Not inherent | ✅ |
| Evidence Citations | Supported | ✅ |

LexGraph extends conventional retrieval by incorporating
structured relationships alongside semantic similarity.

---

## 🛠️ Technology Stack

<div align="center">

### Frontend

<img src="https://skillicons.dev/icons?i=react,ts,vite,css" />

### Backend

<img src="https://skillicons.dev/icons?i=python,fastapi" />

### Infrastructure

<img src="https://skillicons.dev/icons?i=postgres,docker,git,github" />

</div>

| Technology | Purpose |
|---|---|
| React | Interactive user interface |
| TypeScript | Type-safe frontend development |
| Vite | Frontend development and build tooling |
| FastAPI | Backend REST API |
| Python | Application logic and AI pipelines |
| Google Gemini | Entity extraction and answer generation |
| all-MiniLM-L6-v2 | Semantic embedding generation |
| Sentence Transformers | Embedding model execution |
| Qdrant | Vector database and semantic retrieval |
| Neo4j | Knowledge graph storage and traversal |
| PostgreSQL | Application metadata and research history |
| Cytoscape.js | Interactive graph visualization |
| PyMuPDF | PDF text extraction |
| Python-docx | Word document processing |
| JWT and Argon2 | Authentication and password hashing |
| Docker Compose | Containerized database infrastructure |

---

## 📂 Project Structure

```text
LexGraph/
│
├── assets/
│   └── gla-logo.png
│
├── backend/
│   ├── app/
│   │   ├── main.py          # REST API endpoints
│   │   ├── config.py        # Configuration
│   │   ├── auth.py          # Authentication
│   │   ├── store.py         # Database connections
│   │   ├── documents.py     # Document processing
│   │   ├── ingest.py        # Ingestion pipeline
│   │   ├── extract.py       # Knowledge extraction
│   │   ├── retrieve.py      # GraphRAG retrieval
│   │   ├── llm.py           # Gemini integration
│   │   ├── schemas.py       # Data models
│   │   ├── citations.py     # Evidence references
│   │   └── evaluation.py    # Retrieval metrics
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
├── start.bat
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Python 3.12 or compatible newer version
- Node.js and npm
- Docker Desktop
- Git
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/dushyant2006/Jovac_Final_project.git
cd Jovac_Final_project
```

### 2. Start Database Services

```bash
docker compose up -d
```

### 3. Configure the Backend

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

Generate a secure JWT secret:

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

Ensure database credentials and ports match the Docker Compose
configuration.

### 4. Run the Backend

```bash
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

### 5. Run the Frontend

Open a separate terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

### One-Click Startup (Windows)

After completing the initial configuration, run the following
from the project root:

```powershell
.\start.bat
```

### Application Services

| Service | URL |
|---|---|
| LexGraph Application | http://localhost:5173 |
| Backend API | http://127.0.0.1:8000 |
| Swagger Documentation | http://127.0.0.1:8000/docs |
| Neo4j Browser | http://localhost:7474 |
| Qdrant Dashboard | http://localhost:6333/dashboard |

---

## 🔌 API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Application health check |
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Authenticate a user |
| GET | `/auth/me` | Current user information |
| GET | `/cases` | Retrieve research workspaces |
| POST | `/cases` | Create a workspace |
| GET | `/cases/{id}/documents` | Retrieve documents |
| POST | `/cases/{id}/documents` | Upload a document |
| GET | `/cases/{id}/graph` | Retrieve knowledge graph |
| POST | `/cases/{id}/ask` | Execute research query |
| GET | `/cases/{id}/history` | Retrieve research history |

Interactive API documentation is available through FastAPI Swagger UI.

---

## 📊 Retrieval Evaluation

LexGraph includes standard information retrieval evaluation utilities.

| Metric | Description |
|---|---|
| Precision@K | Proportion of retrieved results that are relevant |
| Recall@K | Proportion of relevant evidence successfully retrieved |
| F1 Score | Harmonic mean of precision and recall |
| Reciprocal Rank | Ranking position of the first relevant result |

---

## 💡 Applications

- Legal document analysis
- Judicial precedent discovery
- Statutory provision identification
- Contract and compliance research
- Evidence-based question answering
- Investigation document analysis
- Academic legal research
- Legal knowledge management

---

## 🔒 Security and Responsible AI

LexGraph incorporates JWT-based authentication, Argon2 password
hashing and workspace-level access controls.

API keys and database credentials are managed through environment
variables and must never be committed to the repository.

The application is intended for academic research using public
or fictional legal documents. Document content is processed through
an external generative AI service.

Generated responses should be independently verified against their
original sources. LexGraph is a research assistance platform and
does not replace professional legal advice.

---

## 👥 Project Team Members

<div align="center">

### JOVAC Final Assignment

**GLA University, Mathura**

**Academic Session 2026–2027**

| Team Members |
|:---:|
| **Dushyant Sharma** |
| **Dhruv Kaushik** |
| **Divyanshu Bansal** |
| **Divyansh Veer Singh** |

### Project Mentor

**Mr. Preshit Desai**

GLA University, Mathura

</div>

---

## 🙏 Acknowledgement

We express our sincere gratitude to our project mentor,
**Mr. Preshit Desai**, for his valuable guidance, encouragement
and support throughout the development of LexGraph.

We also thank **GLA University, Mathura**, for providing the
opportunity to explore and apply artificial intelligence,
natural language processing, knowledge graphs and full-stack
development through the JOVAC program.

---

<div align="center">

  <img src="assets/gla-logo.png" alt="GLA University" width="180"/>

  ### LexGraph

  **Intelligence through connected knowledge.**

  Built with Artificial Intelligence, Knowledge Graphs
  and Modern Web Technologies.

  **GLA University · JOVAC 2026–2027**

  <img src="https://capsule-render.vercel.app/api?type=rect&color=274C3D&height=25&section=footer" width="100%"/>

</div>
