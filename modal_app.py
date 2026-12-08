"""Deploy the Car Price Prediction API on Modal.

    modal deploy modal_app.py

The FastAPI app in app/main.py is served at the *.modal.run URL printed by the
deploy. The model pickle, the SHAP background sample and the pins in
requirements.txt are all baked into the image, so the container runs exactly
the code that was tested locally.
"""

from pathlib import Path

import modal

ROOT = Path(__file__).parent

# Kept in step with requirements.txt. The list is inline because this module is
# re-imported inside the container, where requirements.txt is not shipped.
REQUIREMENTS = [
    "fastapi==0.162.5",
    "uvicorn[standard]==0.54.0",
    "pydantic==2.14.4",
    "numpy==2.2.6",
    "pandas==2.3.3",
    "scikit-learn==1.7.2",
    "joblib==1.6.0",
    "shap==0.49.1",
    "openai==3.66.0",
    "python-dotenv==1.2.4",
]

app = modal.App("carprice-api")

image = (
    modal.Image.debian_slim(python_version="3.12")
    .uv_pip_install(*REQUIREMENTS)
    .workdir("/root")
    .add_local_dir(ROOT / "app", "/root/app")
    .add_local_dir(ROOT / "ml", "/root/ml")
    .add_local_dir(ROOT / "llm", "/root/llm")
    .add_local_dir(ROOT / "models", "/root/models")
    .add_local_dir(ROOT / "data" / "processed", "/root/data/processed")
)


# Sized for the free credits: no warm pool, one container idles for 60s after
# the last request and then shuts down, at most two containers ever run at
# once. Measured on this image: ~2.5s to import the app and load the model,
# ~460 MiB peak RSS (hence 1 GiB), and well under a second per /predict.
@app.function(
    image=image,
    secrets=[modal.Secret.from_name("groq-api-key")],
    cpu=0.5,
    memory=1024,
    scaledown_window=60,
    max_containers=2,
    timeout=300,
)
@modal.concurrent(max_inputs=100)
@modal.asgi_app()
def api():
    from app.main import app as web_app

    return web_app
