import os
from dotenv import load_dotenv
from openai import OpenAI


load_dotenv()

MODEL_NAME = "openai/gpt-oss-120b"

_client = None


def get_client():
    """Build the Groq client on first use.

    Doing this lazily keeps the API importable without a key: the price and the
    SHAP explanation still work, and only the written analysis is unavailable.
    """
    global _client
    if _client is None:
        api_key = os.getenv("GROQ_API_KEY")
        if not api_key:
            raise RuntimeError("GROQ_API_KEY is not set")
        _client = OpenAI(
            api_key=api_key,
            base_url="https://api.groq.com/openai/v1"
        )
    return _client


def generate_response(messages):
    response = get_client().chat.completions.create(
        model=MODEL_NAME,
        messages=messages
    )

    return response.choices[0].message.content
