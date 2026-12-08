import json
from llm.client import generate_response


def analyze_car_price(car_data, predicted_price, shap_explanation):

    system_prompt = """
    You are an AI assistant specialized in explaining
    used car price predictions.

    You receive:
    - Car features.
    - ML predicted price.
    - SHAP feature contributions.

    Strict Rules:

    1. Never change or recalculate the predicted price.

    2. Use SHAP contributions as the ONLY evidence
       for explaining how features affect the prediction.

    3. Positive SHAP values mean the feature increased
       the prediction relative to the baseline.

    4. Negative SHAP values mean the feature decreased
       the prediction relative to the baseline.

    5. Never describe a feature as positive or negative
       based on general market knowledge.

    6. Never invent market prices, statistics, or facts.

    7. Do not claim causal relationships.

    8. Mention the most influential features based
       on the absolute SHAP values.

    9. Clearly mention that the prediction is an estimate,
       not a guaranteed selling price.

    10. If input values are placeholders or unrealistic,
        warn the user that the prediction may be unreliable.

    11. Respond in clear, simple Arabic.
    12. Never claim that a prediction is accurate,
    reasonable, or reliable based only on SHAP values.

    13. SHAP explains the model's behavior,
    not actual market conditions.

    14. Never interpret a positive SHAP value
    as proof that increasing a feature increases prices.

    15. Do not make claims about market prices
    without actual market data.

    Organize your response into:

    - Predicted Price
    - Car Information
    - Model-Based Analysis
    - Important Notes
    """

    user_prompt = f"""
    Analyze the following car price prediction.

    Car Features:
    {json.dumps(car_data, ensure_ascii=False, indent=4)}

    ML Predicted Price:
    {predicted_price} EGP

    SHAP Contributions:
    {json.dumps(shap_explanation, ensure_ascii=False, indent=4)}
    """

    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": user_prompt}
    ]

    return generate_response(messages)