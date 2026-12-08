from ml.model_loader import model


def predict_car_price(car_data):
    prediction = model.predict(car_data)
    return prediction[0]