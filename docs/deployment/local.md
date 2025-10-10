# Local Deployment

Complete guide for deploying the Car Price Prediction Platform locally for development and testing.

## 🚀 Quick Local Deployment

### Option 1: Automated Script (Recommended)
```bash
# Clone and start all services
git clone https://github.com/andreaendigital/CarPricePredictor-MLOps-Demo.git
cd CarPricePredictor-MLOps-Demo

# Start all services with one command
bash start-local.sh
```

The script automatically:
1. Installs Python dependencies
2. Starts backend API (Port 5002)
3. Starts documentation server (Port 5004)  
4. Starts frontend web interface (Port 3000)

### Option 2: Manual Service Startup
```bash
# Terminal 1: Backend API
cd backend
pip install -r requirements.txt
python3 app.py

# Terminal 2: Frontend Web Interface  
cd frontend
pip install flask
python3 app.py

# Terminal 3: Documentation Server (Optional)
cd backend
python3 app_swagger.py
```

## 🔧 Environment Setup

### Prerequisites
- **Python 3.9+**
- **pip** (Python package manager)
- **Git**
- **4GB RAM** (minimum)
- **1GB storage** (for dependencies and model)

### Virtual Environment (Recommended)
```bash
# Create isolated environment
python3 -m venv car-price-env

# Activate environment
# macOS/Linux:
source car-price-env/bin/activate
# Windows:
car-price-env\Scripts\activate

# Install dependencies
pip install --upgrade pip
cd backend && pip install -r requirements.txt
cd ../frontend && pip install -r requirements.txt
```

## 🌐 Service Configuration

### Backend API Configuration
**File**: `backend/app.py`
```python
# Development configuration
if __name__ == "__main__":
    app.run(
        debug=True,          # Enable debug mode
        host="0.0.0.0",     # Accept all connections
        port=5002,          # Backend API port
        use_reloader=True   # Auto-reload on changes
    )
```

### Frontend Configuration
**File**: `frontend/app.py`
```python
# Frontend configuration
if __name__ == "__main__":
    app.run(
        debug=True,          # Enable debug mode
        host="0.0.0.0",     # Accept all connections
        port=3000,          # Frontend web port
        use_reloader=True   # Auto-reload on changes
    )
```

### Documentation Configuration
**File**: `backend/app_swagger.py`
```python
# Documentation server
if __name__ == "__main__":
    app.run(
        debug=True,
        host="0.0.0.0",
        port=5004          # Documentation port
    )
```

## 🐳 Docker Local Deployment

### Using Docker Compose
```bash
# Start with Docker (if available)
docker-compose -f docker-compose.dev.yml up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Docker Compose Configuration
**File**: `docker-compose.dev.yml`
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5002:5002"
    volumes:
      - ./backend:/app
    environment:
      - FLASK_ENV=development
      
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    volumes:
      - ./frontend:/app
    depends_on:
      - backend
```

### Using Make Commands
```bash
# See available commands
make help

# Start development environment
make run-dev

# Run tests
make test
```

## 🔍 Service Verification

### Health Checks
```bash
# Check backend API
curl http://localhost:5002/
# Expected: API status response

# Check frontend
curl http://localhost:3000/
# Expected: HTML response

# Check documentation
curl http://localhost:5004/docs-menu
# Expected: Documentation menu
```

### Test API Endpoints
```bash
# Test price prediction
curl "http://localhost:5002/precio_actual?model_year=2020&age=4&fuel_type=Gasoline&transmission=Automatic&clean_title=1"

# Expected response:
{
  "precio_actual_estimado": 25000000,
  "detalles_vehiculo": {...},
  "timestamp": "2024-01-01T12:00:00Z"
}
```

## 🌐 Access Points

| Service | URL | Purpose |
|---------|-----|---------|
| **Web Application** | [http://localhost:3000](http://localhost:3000) | Main user interface |
| **Backend API** | [http://localhost:5002](http://localhost:5002) | REST API endpoints |
| **Swagger UI** | [http://localhost:5004/docs/](http://localhost:5004/docs/) | Interactive API docs |
| **ReDoc** | [http://localhost:5004/redoc](http://localhost:5004/redoc) | Alternative API docs |
| **Documentation Menu** | [http://localhost:5004/docs-menu](http://localhost:5004/docs-menu) | Documentation hub |

## 🔧 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Check what's using the ports
lsof -i :3000 :5002 :5004

# Kill processes if needed
kill -9 $(lsof -t -i:3000)
kill -9 $(lsof -t -i:5002)
kill -9 $(lsof -t -i:5004)
```

#### Python/Dependency Issues
```bash
# Check Python version
python3 --version
# Should be 3.9 or higher

# Reinstall dependencies
pip install --upgrade pip
pip install -r backend/requirements.txt
pip install -r frontend/requirements.txt

# Clear Python cache
find . -type d -name "__pycache__" -delete
find . -name "*.pyc" -delete
```

#### CORS Issues
If frontend can't connect to backend:
```python
# Check CORS configuration in backend/app.py
from flask_cors import CORS
CORS(app, origins=["http://localhost:3000"])
```

#### Model Loading Issues
```bash
# Check if model file exists
ls -la backend/modelo/modelo.joblib

# If missing, the system will use fallback calculations
# Check backend logs for "Warning: ML model not found"
```

## 📊 Development Mode Features

### Debug Mode Benefits
- **Auto-reload**: Changes trigger automatic restart
- **Detailed errors**: Full stack traces in browser
- **Template reloading**: HTML changes appear immediately
- **Static file serving**: CSS/JS served directly

### Development Tools
```bash
# Code formatting
python -m black backend/ frontend/

# Linting
flake8 backend/ frontend/ --max-line-length=127

# Testing
python -m pytest tests/ -v

# Coverage report
python -m pytest --cov=. --cov-report=html
```

## 🔄 Service Management

### Starting Services Individually
```bash
# Start backend only
cd backend && python3 app.py

# Start frontend only (requires backend running)
cd frontend && python3 app.py

# Start documentation only
cd backend && python3 app_swagger.py
```

### Stopping Services
```bash
# Stop all services
# Press Ctrl+C in each terminal

# Or kill by port
pkill -f "python3 app.py"
```

### Restarting Services
```bash
# Restart with auto-reload (development mode)
# Just save any Python file and services auto-restart

# Manual restart
pkill -f "python3 app.py"
bash start-local.sh
```

## 📈 Performance Monitoring

### Local Performance Metrics
```bash
# Monitor resource usage
top -p $(pgrep -f "python3 app.py")

# Check memory usage
ps aux | grep "python3 app.py"

# Monitor network connections
netstat -tulpn | grep :300[024]
```

### Log Monitoring
```bash
# Backend logs (if logging enabled)
tail -f backend/app.log

# System logs
tail -f /var/log/syslog | grep python
```

## 🚀 Next Steps

After successful local deployment:

1. **Test the Platform**: Use the web interface at [localhost:3000](http://localhost:3000)
2. **Explore API**: Check [localhost:5004](http://localhost:5004) for documentation
3. **Development**: Follow [Development Setup](../development/setup.md) guide
4. **Production**: See [Production Deployment](production.md) for live deployment