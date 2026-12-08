import joblib
import shap
import numpy as np
import pandas as pd

from pathlib import Path


# Project paths
BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = BASE_DIR / "models" / "car_price_model.pkl"

BACKGROUND_PATH = (
    BASE_DIR / "data" / "processed" / "shap_background.csv"
)


# Load model and background data
pipeline = joblib.load(MODEL_PATH)

background = pd.read_csv(BACKGROUND_PATH)


# Get pipeline components
preprocessor = pipeline.named_steps["preprocessor"]
rf_model = pipeline.named_steps["model"]


# Transform background data
background_transformed = preprocessor.transform(background)

if hasattr(background_transformed, "toarray"):
    background_transformed = background_transformed.toarray()

background_transformed = np.asarray(
    background_transformed,
    dtype=np.float64
)


# Initialize SHAP explainer
explainer = shap.TreeExplainer(
    rf_model,
    data=background_transformed,
    feature_perturbation="interventional",
    model_output="raw"
)


def explain_prediction(car_data):

    # Convert input data to DataFrame
    car_df = pd.DataFrame([car_data])

    # Transform input data
    transformed_data = preprocessor.transform(car_df)

    if hasattr(transformed_data, "toarray"):
        transformed_data = transformed_data.toarray()

    transformed_data = np.asarray(
        transformed_data,
        dtype=np.float64
    )

    # Calculate SHAP values
    shap_values = explainer.shap_values(transformed_data)

    # Get transformed feature names
    feature_names = preprocessor.get_feature_names_out()

    # Create explanation DataFrame
    shap_df = pd.DataFrame({
        "feature": feature_names,
        "shap_value": shap_values[0]
    })

    # Map transformed features to original features
    def get_original_feature(feature):

        group, column = feature.split("__", 1)

        if group in ["num", "binary"]:
            return column

        return group

    shap_df["original_feature"] = shap_df["feature"].apply(
        get_original_feature
    )

    # Aggregate SHAP values
    grouped_shap = (
        shap_df.groupby("original_feature")["shap_value"]
        .sum()
        .sort_values(key=abs, ascending=False)
    )

    # Prepare explanation
    explanation_df = grouped_shap.rename(
        "shap_value"
    ).reset_index()

    explanation_df["feature_value"] = (
        explanation_df["original_feature"].map(car_df.iloc[0])
    )

    explanation_df["impact"] = np.where(
        explanation_df["shap_value"] > 0,
        "positive",
        "negative"
    )

    return explanation_df.to_dict(orient="records")