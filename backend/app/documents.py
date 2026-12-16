import re
import hashlib
import fitz

from io import BytesIO
from pathlib import Path
from docx import Document
from dataclasses import dataclass

from .config import settings


@dataclass
class DocumentChunk:

    page: int
    index: int
    text: str


def calculate_hash(data: bytes):

    return hashlib.sha256(data).hexdigest()


def clean_text(text: str):

    text = text.replace("\x00", "")
    text = re.sub(r"\s+", " ", text)

    return text.strip()


def extract_pages(filename: str, data: bytes):

    extension = Path(filename).suffix.lower()

    if extension == ".pdf":

        with fitz.open(
            stream=data,
            filetype="pdf"
        ) as document:

            if document.is_encrypted:
                raise ValueError(
                    "Encrypted PDFs are not supported"
                )

            return [
                (index + 1, page.get_text())
                for index, page in enumerate(document)
            ]

    if extension == ".txt":

        return [
            (1, data.decode("utf-8-sig"))
        ]

    if extension == ".docx":

        document = Document(BytesIO(data))

        paragraphs = [
            paragraph.text
            for paragraph in document.paragraphs
        ]

        for table in document.tables:

            for row in table.rows:

                paragraphs.append(
                    " | ".join(
                        cell.text for cell in row.cells
                    )
                )

        return [(1, "\n".join(paragraphs))]

    raise ValueError(
        "Only PDF, TXT and DOCX files are supported"
    )


def split_text(text: str):

    words = clean_text(text).split()

    size = settings.CHUNK_SIZE
    overlap = settings.CHUNK_OVERLAP

    if size <= 0 or overlap < 0 or overlap >= size:
        raise ValueError("Invalid chunk configuration")

    step = size - overlap

    result = []

    for start in range(0, len(words), step):

        chunk = words[start:start + size]

        if chunk:
            result.append(" ".join(chunk))

        if start + size >= len(words):
            break

    return result


def process_document(filename: str, data: bytes):

    if not data:
        raise ValueError("Document is empty")

    max_size = settings.MAX_FILE_SIZE_MB * 1024 * 1024

    if len(data) > max_size:
        raise ValueError("Document exceeds size limit")

    pages = extract_pages(filename, data)

    chunks = []

    for page_number, text in pages:

        for chunk in split_text(text):

            chunks.append(
                DocumentChunk(
                    page=page_number,
                    index=len(chunks),
                    text=chunk
                )
            )

    if not chunks:

        raise ValueError(
            "No readable text found. "
            "Scanned documents require OCR."
        )

    return {
        "file_hash": calculate_hash(data),
        "page_count": len(pages),
        "chunk_count": len(chunks),
        "chunks": chunks
    }