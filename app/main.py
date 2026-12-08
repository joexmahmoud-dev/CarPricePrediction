from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import pandas as pd
from ml.prediction import predict_car_price
from llm.analyzer import analyze_car_price
from ml.explainer import explain_prediction

app = FastAPI(
    title="Car Price Prediction API",
    description="API for predicting used car prices",
    version="1.0.0"
)

# The React client is served from another origin (Vercel), so the API allows
# cross-origin calls. Tighten allow_origins to the deployed frontend URL if
# the API is ever exposed beyond this project.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Car Price Prediction API is running!"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


class CarFeatures(BaseModel):
    company: str
    model: str
    year: int = Field(gt=1900, le=2027)
    mileage: float = Field(ge=0)
    color: str
    location: str
    Automatic: int = Field(ge=0, le=1)
    Air_Conditioner: int = Field(ge=0, le=1, alias="Air Conditioner")
    Remote_Control: int = Field(ge=0, le=1, alias="Remote Control")
    Power_Steering: int = Field(ge=0, le=1, alias="Power Steering")
    Unknown: int = Field(ge=0, le=1)




@app.post("/predict")
def predict(car: CarFeatures):

    # Convert input data
    car_features = car.model_dump(by_alias=True)

    # Prepare data for ML model
    car_data = pd.DataFrame([car_features])

    # Get ML prediction
    prediction = predict_car_price(car_data)

    # Generate SHAP explanation
    shap_explanation = explain_prediction(car_features)

    # Generate LLM analysis. The price and the SHAP explanation do not depend
    # on it, so a missing key, rate limit or LLM outage leaves them intact.
    try:
        analysis = analyze_car_price(
            car_features,
            float(prediction),
            shap_explanation
        )
    except Exception as exc:
        print(f"LLM analysis unavailable: {exc}")
        analysis = None

    return {
        "predicted_price": round(float(prediction), 2),
        "currency": "EGP",
        "shap_explanation": shap_explanation,
        "analysis": analysis
    }
