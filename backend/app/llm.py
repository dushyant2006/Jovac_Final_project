import json

from functools import lru_cache
from google import genai
from google.genai import types

from .config import settings


@lru_cache
def get_client():

    if not settings.GEMINI_API_KEY:
        raise RuntimeError("Gemini API key is missing")

    return genai.Client(
        api_key=settings.GEMINI_API_KEY
    )


def generate_text(prompt, system_instruction=None):

    response = get_client().models.generate_content(
        model=settings.GEMINI_MODEL,
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=system_instruction,
            temperature=0.1,
            max_output_tokens=4096
        )
    )

    if not response.text:
        raise RuntimeError("Empty LLM response")

    return response.text.strip()


def generate_json(prompt, system_instruction=None):

    response = get_client().models.generate_content(
        model=settings.GEMINI_MODEL,
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=system_instruction,
            temperature=0,
            response_mime_type="application/json",
            max_output_tokens=8192
        )
    )

    if not response.text:
        raise RuntimeError("Empty LLM response")

    return json.loads(response.text)