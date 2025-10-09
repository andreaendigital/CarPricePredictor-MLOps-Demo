# Car Price Prediction API - Backend

## Overview
REST API for vehicle price prediction using machine learning. This backend service provides endpoints for current price estimation, future price forecasting, and vehicle listing management.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
pip install -r requirements.txt
```

### 2. Run Application
```bash
python app.py
```

### 3. Access API
```
http://localhost:5000
```

## 📋 API Endpoints

### 1. GET `/precio_actual` - Current Vehicle Price
**Description:** Predicts the current market value of a vehicle based on its characteristics.

**Parameters:**
- `model_year` (int): Vehicle manufacturing year
- `age` (int): Vehicle age in years
- `fuel_type` (string): Fuel type (Gasoline, Diesel, Electric, Hybrid)
- `transmission` (string): Transmission type (Automatic, Manual)
- `clean_title` (int): Clean title status (1 = Yes, 0 = No)

**Example Request:**
```bash
curl "http://localhost:5000/precio_actual?model_year=2018&age=7&fuel_type=Gasoline&transmission=Automatic&clean_title=1"
```

**Example Response:**
```json
{
  "datos": {
    "model_year": 2018,
    "age": 7,
    "fuel_type": "Gasoline",
    "transmission": "Automatic",
    "clean_title": 1
  },
  "precio_actual_estimado": 15750.50
}
```

### 2. GET `/prediccion_futura` - Future Price Prediction
**Description:** Forecasts the vehicle's price after a specified number of months using depreciation models.

**Parameters:**
- Same as `/precio_actual`
- `meses` (int, optional): Months ahead for prediction (default: 12)

**Example Request:**
```bash
curl "http://localhost:5000/prediccion_futura?model_year=2018&age=7&fuel_type=Gasoline&transmission=Automatic&clean_title=1&meses=24"
```

**Example Response:**
```json
{
  "datos": {
    "model_year": 2018,
    "age": 7,
    "fuel_type": "Gasoline",
    "transmission": "Automatic",
    "clean_title": 1
  },
  "meses": 24,
  "precio_actual_estimado": 15750.50,
  "precio_estimado_futuro": 12850.25
}
```

### 3. POST `/publicar_vehiculo` - Add Vehicle Listing
**Description:** Adds a new vehicle to the platform's database and provides price recommendation.

**Request Body:**
```json
{
  "model_year": 2020,
  "age": 5,
  "fuel_type": "Gasoline",
  "transmission": "Automatic",
  "clean_title": 1,
  "precio": 25000000
}
```

**Example Request:**
```bash
curl -X POST http://localhost:5000/publicar_vehiculo \
  -H "Content-Type: application/json" \
  -d '{
    "model_year": 2020,
    "age": 5,
    "fuel_type": "Gasoline",
    "transmission": "Automatic",
    "clean_title": 1,
    "precio": 25000000
  }'
```

**Example Response:**
```json
{
  "message": "Vehículo publicado con éxito",
  "vehiculo_id": 1,
  "precio_publicado": 25000000,
  "precio_recomendado_modelo": 22500000,
  "datos": {
    "id": 1,
    "model_year": 2020,
    "age": 5,
    "fuel_type": "Gasoline",
    "transmission": "Automatic",
    "clean_title": 1,
    "precio": 25000000
  }
}
```

## 🛠 Technical Details

**Framework:** Flask 2.3.3  
**ML Model:** XGBoost (loaded from `modelo/modelo.joblib`)  
**Data Storage:** JSON file (`vehiculos.json`)  
**Dependencies:** See `requirements.txt`

## 📁 Project Structure
```
├── app.py              # Main Flask application
├── requirements.txt    # Python dependencies
├── .gitignore         # Git ignore rules
├── vehiculos.json     # Vehicle data storage
├── modelo/
│   └── modelo.joblib  # Trained ML model
├── api/               # API modules
├── logic/             # Business logic
└── sebas/             # Additional resources
```

## 🔧 Development

**Environment Setup:**
```bash
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

**Run in Debug Mode:**
```bash
export FLASK_ENV=development  # On Windows: set FLASK_ENV=development
python app.py
```