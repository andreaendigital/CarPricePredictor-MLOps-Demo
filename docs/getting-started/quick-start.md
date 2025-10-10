# Quick Start Guide

Get your Car Price Prediction Platform running in minutes!

## Prerequisites

- **Python 3.9+**
- **pip** (Python package manager)
- **Git**
- **Modern web browser**

## 🚀 Option 1: Automated Setup (Recommended)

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

### Step 1: Backend Setup
```bash
cd backend
pip install -r requirements.txt
python3 app.py
```

### Step 2: Frontend Setup
```bash
# In a new terminal
cd frontend
pip install flask
python3 app.py
```

## 🌐 Access Your Platform

| Service | URL | Purpose |
|---------|-----|---------|
| **Web Application** | [http://localhost:3000](http://localhost:3000) | Main user interface |
| **Backend API** | [http://localhost:5002](http://localhost:5002) | REST API endpoints |
| **API Documentation** | [http://localhost:5004/docs-menu](http://localhost:5004/docs-menu) | Interactive API docs |

![Car Price Prediction Platform Demo](../assets/images/app-demo.jpg)
*Car Price Prediction Platform - Main Interface with Real-time ML Predictions*

## 🧪 Test Your Installation

### Test Backend API
```bash
curl "http://localhost:5002/precio_actual?model_year=2020&age=4&fuel_type=Gasoline&transmission=Automatic&clean_title=1"
```

### Test Frontend
1. Open [http://localhost:3000](http://localhost:3000)
2. Fill out the car details form
3. Click "Get Price Prediction"
4. Verify you receive a price estimate

## 🛑 Stopping Services

Press `Ctrl+C` in each terminal window to stop the services.

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Check what's using the port
lsof -i :3000
lsof -i :5002

# Kill the process if needed
kill -9 <PID>
```

### Missing Dependencies
```bash
# Install missing packages
pip install flask xgboost flask-restx flask-cors
```

## ✅ Next Steps

- **[API Documentation](../api/endpoints.md)** - Explore the ML API
- **[Architecture](../architecture/overview.md)** - Understand the system
- **[Development Setup](../development/setup.md)** - Set up development environment