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

REQUIREMENTS = [
    line.strip()
    for line in (ROOT / "requirements.txt").read_text().splitlines()
    if line.strip() and not line.strip().startswith("#")
]

app = modal.App("carprice-api")

image = (
    modal.Image.debian_slim(python_version="3.12")
    .uv_pip_install(*REQUIREMENTS)
    .add_local_dir(ROOT / "app", "/root/app")
    .add_local_dir(ROOT / "ml", "/root/ml")
    .add_local_dir(ROOT / "llm", "/root/llm")
    .add_local_dir(ROOT / "models", "/root/models")
    .add_local_dir(ROOT / "data" / "processed", "/root/data/processed")
    .workdir("/root")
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
