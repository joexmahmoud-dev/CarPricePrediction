from fastapi import FastAPI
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

    # Generate LLM analysis
    analysis = analyze_car_price(
        car_features,
        float(prediction),
        shap_explanation
    )

    return {
        "predicted_price": round(float(prediction), 2),
        "currency": "EGP",
        "shap_explanation": shap_explanation,
        "analysis": analysis
    }