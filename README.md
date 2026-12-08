# Car Price Prediction

A used-car price estimator: a FastAPI backend serving a trained regression model, a React frontend, and the notebook and data used to train it.

## Structure

- `app/` — FastAPI application and API routes
- `ml/` — training and feature code
- `llm/` — model-facing helpers
- `frontend/` — React client
- `notebooks/` — exploratory notebook used to build the model
- `data/` — the CSV data used for training
- `models/` — where the trained model is loaded from (see below)

## The trained model is not in this repository

`models/car_price_model.pkl` is not committed. It is about 155 MB, over GitHub's 100 MB per-file limit, and a binary that large does not belong in git history. `models/*.pkl` is in `.gitignore` for that reason.

To run the API you need to place the trained model at `models/car_price_model.pkl` yourself: either train it from the notebook in `notebooks/` against the CSVs in `data/`, or copy the pickle from wherever it is stored.

## Configuration

Copy `.env.example` to `.env` and fill it in. The API key is read from the environment; no credentials are stored in the repository.

## Running

Backend:

```
pip install fastapi uvicorn pandas scikit-learn joblib python-dotenv
uvicorn app.main:app --reload
```

(The project ships no requirements file; the imports in `app/` and `ml/` are the source of truth for what to install.)

Frontend:

```
cd frontend
npm install
npm start
```
