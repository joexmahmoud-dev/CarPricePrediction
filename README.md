# Car Price Prediction

A used-car price estimator: a FastAPI backend serving a trained regression model, a React frontend, and the notebook and data used to train it.

## Structure

- `app/` — FastAPI application and API routes
- `ml/` — training, model loading, prediction and SHAP code
- `llm/` — the Groq-hosted LLM that writes the plain-language analysis
- `frontend/` — React client
- `notebooks/` — exploratory notebook used to build the model
- `data/` — the CSV data used for training
- `models/` — the served model

## The model

`models/car_price_model.pkl` is committed (about 14 MB). It is a scikit-learn pipeline: the column transformer from `ml/train.py` plus a `RandomForestRegressor`.

It is a reduced-size retrain of the original project model, not a different model: same data, same preprocessing, same estimator, smaller forest so it can be committed and served on a 512 MB free instance.

| | trees | min_samples_leaf | pickle | held-out R2 | MAPE |
|---|---|---|---|---|---|
| original | 200 | 2 | ~155 MB | 0.679 | — |
| committed | 100 | 3 | 13.6 MB | 0.670 | 18% |

Reproduce the committed model with:

```
python -m ml.train
```

and the original with `python -m ml.train --trees 200 --min-samples-leaf 2`. The original pickles to roughly 155 MB, over GitHub's 100 MB per-file limit and too large for a 512 MB instance, which is why the smaller forest is the one in the repo. Nothing in `app/` needs to change either way: it loads whatever is at `models/car_price_model.pkl`.

## Configuration

Copy `.env.example` to `.env` and fill it in. `GROQ_API_KEY` is read from the environment; no credentials are stored in the repository. Without a key the API still returns the price and the SHAP explanation, and `analysis` comes back `null`.

## Running locally

Backend:

```
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend:

```
cd frontend
npm install
npm run dev
```

The Vite dev server proxies `/api` to the local backend, so no CORS setup is needed locally.

## Deployment

Backend on Modal, frontend on Vercel.

- Modal: `modal deploy modal_app.py` builds the image from `requirements.txt` and serves `app/main.py` at the `*.modal.run` URL it prints. The image carries the model, the SHAP background sample and the API code. `GROQ_API_KEY` is read from a Modal secret named `groq-api-key`; without that secret the API still returns prices and SHAP values and sends `analysis: null`.
- Vercel: root directory `frontend`, framework Vite, and `VITE_API_BASE_URL` set to the Modal URL. `src/services/api.js` reads that variable.
- The API enables CORS for any origin so the deployed frontend can call it.

Modal scales to zero after five idle minutes, so the first request after a quiet period waits a few seconds while the container starts and the model loads.
