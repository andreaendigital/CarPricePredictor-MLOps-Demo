# 🚗 Car Price Prediction Platform - SCRUM-89 Unified

## 📁 Project Structure

```
p1/
├── frontend/           # Frontend Application (Port 3000)
│   ├── app.py         # Flask frontend server
│   ├── static/        # CSS, JS, images
│   ├── templates/     # HTML templates
│   ├── api/           # API blueprints
│   ├── config/        # Configuration
│   ├── logic/         # Business logic
│   └── tests/         # Frontend tests
│
├── backend/            # Backend API (Port 5002)
│   ├── app.py         # Simple ML API
│   ├── app_swagger.py # Professional Swagger API
│   ├── modelo/        # ML model files
│   ├── vehiculos.json # Data storage
│   └── requirements.txt
│
└── README_UNIFIED.md   # This file
```

## 🚀 Quick Start

### Frontend (Port 3000)
```bash
cd frontend
pip install -r requirements.txt
python3 app.py
```
Access: `http://localhost:3000`

### Backend (Port 5002)
```bash
cd backend
pip install -r requirements.txt
python3 app.py          # Simple API
# OR
python3 app_swagger.py  # Swagger API (Port 5004)
```
Access: `http://localhost:5002` or `http://localhost:5004`

## 🎯 Usage

1. **Start Backend**: `cd backend && python3 app.py`
2. **Start Frontend**: `cd frontend && python3 app.py` (new terminal)
3. **Use Application**: Visit `http://localhost:3000`

## 📊 API Endpoints

- **GET** `/precio_actual` - Current price prediction
- **GET** `/prediccion_futura` - Future price forecasting
- **POST** `/publicar_vehiculo` - Vehicle publishing

## 🔧 Development

Both frontend and backend work independently:
- **Frontend**: Serves HTML/CSS/JS and handles user interface
- **Backend**: Provides ML predictions via REST API
- **Communication**: Frontend calls backend API endpoints

No more branch switching issues! 🎉