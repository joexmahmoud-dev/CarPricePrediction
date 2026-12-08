"""Train the served model.

Run from the project root:

    python -m ml.train

The defaults reproduce the committed model (100 trees, min_samples_leaf=3).
The notebook's full-size forest (200 trees, min_samples_leaf=2) scores about
the same but pickles to ~155 MB, which is why the served copy is smaller.
"""

import argparse
from pathlib import Path

import joblib
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestRegressor
from sklearn.impute import SimpleImputer
from sklearn.metrics import mean_absolute_percentage_error, r2_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_PATH = BASE_DIR / "data" / "processed" / "cleaned_cars.csv"
MODEL_PATH = BASE_DIR / "models" / "car_price_model.pkl"

NUMERIC = ["year", "mileage"]
CATEGORICAL = ["company", "model", "color", "location"]
BINARY = ["Automatic", "Air Conditioner", "Remote Control", "Power Steering", "Unknown"]


def build_preprocessor():
    numeric = Pipeline([("imputer", SimpleImputer(strategy="median"))])

    def categorical():
        return Pipeline([
            ("imputer", SimpleImputer(strategy="most_frequent")),
            ("encoder", OneHotEncoder(
                handle_unknown="infrequent_if_exist",
                min_frequency=10,
                sparse_output=True,
            )),
        ])

    return ColumnTransformer([
        ("num", numeric, NUMERIC),
        ("company", categorical(), ["company"]),
        ("model", categorical(), ["model"]),
        ("color", Pipeline([("encoder", OneHotEncoder(handle_unknown="ignore"))]), ["color"]),
        ("location", categorical(), ["location"]),
        ("binary", "passthrough", BINARY),
    ], remainder="drop")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--trees", type=int, default=100)
    parser.add_argument("--min-samples-leaf", type=int, default=3)
    parser.add_argument("--out", type=Path, default=MODEL_PATH)
    args = parser.parse_args()

    df = pd.read_csv(DATA_PATH)
    features = df.drop(columns=["price"])
    target = df["price"]

    X_train, X_test, y_train, y_test = train_test_split(
        features, target, test_size=0.2, random_state=4
    )

    pipeline = Pipeline([
        ("preprocessor", build_preprocessor()),
        ("model", RandomForestRegressor(
            n_estimators=args.trees,
            min_samples_leaf=args.min_samples_leaf,
            n_jobs=-1,
            random_state=42,
        )),
    ])
    pipeline.fit(X_train, y_train)

    predictions = pipeline.predict(X_test)
    print(f"R2   {r2_score(y_test, predictions):.4f}")
    print(f"MAPE {mean_absolute_percentage_error(y_test, predictions):.3f}")

    args.out.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(pipeline, args.out, compress=3)
    print(f"Saved {args.out} ({args.out.stat().st_size / 1e6:.1f} MB)")


if __name__ == "__main__":
    main()
