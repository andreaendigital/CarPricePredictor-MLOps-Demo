# Quick Start Guide

Get your Car Price Prediction Platform up and running in minutes!

## Prerequisites

Before you begin, ensure you have the following installed:

- **Python 3.9+**
- **pip** (Python package manager)
- **Git**
- **Modern web browser**

## 🚀 Option 1: Automated Setup (Recommended)

The fastest way to get started:

```bash
# Clone the repository
git clone https://github.com/andreaendigital/CarPricePredictor-MLOps-Demo.git
cd CarPricePredictor-MLOps-Demo

# Start all services with one command
bash start-local.sh
```

This script will:

1. Install all dependencies
2. Start the backend API (Port 5002)
3. Start the documentation server (Port 5004)
4. Start the frontend web interface (Port 3000)

## 🔧 Option 2: Manual Setup

If you prefer manual control:

### Step 1: Backend Setup

```bash
cd backend
pip install -r requirements.txt
python3 app.py
```

The backend API will be available at `http://localhost:5002`

### Step 2: Frontend Setup

```bash
# In a new terminal
cd frontend
pip install flask
python3 app.py
```

The web interface will be available at `http://localhost:3000`

### Step 3: Documentation (Optional)

```bash
# In a new terminal
cd backend
python3 app_swagger.py
```

API documentation will be available at `http://localhost:5004`

## 🌐 Access Your Platform

Once everything is running, you can access:

| Service | URL | Purpose |
|---------|-----|---------|
| **Web Application** | [http://localhost:3000](http://localhost:3000) | Main user interface |
| **Backend API** | [http://localhost:5002](http://localhost:5002) | REST API endpoints |
| **API Documentation** | [http://localhost:5004/docs-menu](http://localhost:5004/docs-menu) | Interactive API docs |
| **Swagger UI** | [http://localhost:5004/docs/](http://localhost:5004/docs/) | Swagger interface |
| **ReDoc** | [http://localhost:5004/redoc](http://localhost:5004/redoc) | Alternative API docs |

## 🧪 Test Your Installation

### 1. Test Backend API

```bash
curl "http://localhost:5002/precio_actual?model_year=2020&age=4&fuel_type=Gasoline&transmission=Automatic&clean_title=1"
```

Expected response:
```json
{
  "precio_actual_estimado": 25000,
  "detalles_vehiculo": {...},
  "timestamp": "2024-01-01T12:00:00Z"
}
```

### 2. Test Frontend

1. Open [http://localhost:3000](http://localhost:3000)
2. Fill out the car details form
3. Click "Get Price Prediction"
4. Verify you receive a price estimate

## 🛑 Stopping Services

To stop all services:

- **If using start-local.sh**: Press `Ctrl+C` in the terminal
- **If manual setup**: Press `Ctrl+C` in each terminal window

## 🔧 Troubleshooting

### Port Already in Use

If you get port conflicts:

```bash
# Check what's using the port
lsof -i :3000
lsof -i :5002
lsof -i :5004

# Kill the process if needed
kill -9 <PID>
```

### Missing Dependencies

```bash
# Install missing packages
pip install flask xgboost flask-restx flask-cors

# Or install from requirements
pip install -r backend/requirements.txt
pip install -r frontend/requirements.txt
```

### Python Version Issues

Ensure you're using Python 3.9+:

```bash
python3 --version
# Should show Python 3.9.x or higher
```

## ✅ Next Steps

Now that your platform is running:

1. **Explore the API**: Visit the [API Documentation](../api/endpoints.md)
2. **Learn the Architecture**: Check out [System Architecture](../architecture/overview.md)
3. **Set up Development**: Follow the [Development Setup](../development/setup.md)
4. **Deploy to Production**: See [Deployment Guide](../deployment/production.md)

!!! success "Platform Ready!"
    
    Your Car Price Prediction Platform is now running! Start making predictions and exploring the features.