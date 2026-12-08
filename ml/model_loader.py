
import joblib
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = BASE_DIR / "models" / "car_price_model.pkl"

model = joblib.load(MODEL_PATH)

print("Model loaded successfully!")
