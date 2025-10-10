# Development Environment Setup

Complete guide for setting up a development environment.

## 🛠️ Requirements

| Component | Version | Purpose |
|-----------|---------|---------|
| **Python** | 3.9+ | Backend runtime |
| **Flask** | 2.3.3+ | Web framework |
| **XGBoost** | 2.1.3 | ML framework |
| **pytest** | 7.4.3+ | Testing |

## 🚀 Quick Setup

### Option 1: Automated Setup
```bash
git clone https://github.com/andreaendigital/CarPricePredictor-MLOps-Demo.git
cd CarPricePredictor-MLOps-Demo
bash start-local.sh
```

### Option 2: Manual Setup

#### Step 1: Environment Preparation
```bash
# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Upgrade pip
pip install --upgrade pip
```

#### Step 2: Install Dependencies
```bash
# Backend dependencies
cd backend && pip install -r requirements.txt && cd ..

# Frontend dependencies  
cd frontend && pip install -r requirements.txt && cd ..

# Development tools
pip install black flake8 pytest pytest-cov requests
```

#### Step 3: Start Services
```bash
# Terminal 1: Backend API (Port 5002)
cd backend && python3 app.py

# Terminal 2: Frontend Web Interface (Port 3000)
cd frontend && python3 app.py

# Terminal 3: Documentation Server (Port 5004) - Optional
cd backend && python3 app_swagger.py
```

## 🏗️ Project Structure

```
📁 Project Root
├── 🚀 backend/          # ML API (Port 5002)
│   ├── app.py           # Main API server
│   ├── modelo/          # XGBoost model
│   └── requirements.txt # Dependencies
├── 🎨 frontend/         # Web Interface (Port 3000)
│   ├── app.py           # Web server
│   ├── templates/       # HTML templates
│   ├── static/          # CSS, JS
│   └── tests/           # Frontend tests
└── 🧪 tests/            # Integration tests
```

## 🔧 IDE Configuration

### Visual Studio Code Setup

![VS Code Git Workflow](../assets/images/vscode-git-workflow.jpeg)
*VS Code Development Environment with Git Integration and Branch Management*

#### Recommended Extensions
```json
{
    "recommendations": [
        "ms-python.python",
        "ms-python.black-formatter",
        "ms-python.flake8",
        "ms-vscode.vscode-json"
    ]
}
```

#### Workspace Settings (`.vscode/settings.json`)
```json
{
    "python.defaultInterpreterPath": "./venv/bin/python",
    "python.formatting.provider": "black",
    "python.linting.flake8Enabled": true,
    "python.testing.pytestEnabled": true
}
```

## 🧪 Development Workflow

### Code Quality
```bash
# Format code
python -m black backend/ frontend/

# Check linting
flake8 backend/ frontend/ --max-line-length=127

# Run tests
python -m pytest tests/ -v --cov=.
```

### Testing Strategy
```bash
# Backend tests
cd backend && python -m pytest ../tests/test_backend.py -v

# Frontend tests  
cd frontend && python -m pytest tests/ -v

# Integration tests
python -m pytest tests/test_integration.py -v
```

## 🐳 Docker Development

### Development with Docker
```bash
# Start development environment
make run-dev

# Run tests
make test

# See available commands
make help
```

### Docker Compose Configuration
```yaml
# docker-compose.dev.yml
version: '3.8'
services:
  backend:
    build: ./backend
    ports: ["5002:5002"]
    volumes: ["./backend:/app"]
    
  frontend:
    build: ./frontend
    ports: ["3000:3000"]
    volumes: ["./frontend:/app"]
```

## 🔍 Debugging

### Common Issues

#### Port Conflicts
```bash
# Check port usage
lsof -i :3000 :5002 :5004

# Kill processes
kill -9 $(lsof -t -i:3000)
```

#### Python Path Issues
```bash
# Add to Python path
export PYTHONPATH="${PYTHONPATH}:$(pwd)"
```

#### CORS Issues
```python
# Backend CORS configuration
from flask_cors import CORS
app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])
```

### Debug Configuration
```python
# Enable debug mode
app.config['DEBUG'] = True
app.config['TEMPLATES_AUTO_RELOAD'] = True

# Logging
import logging
logging.basicConfig(level=logging.DEBUG)
```

## 📊 Performance Monitoring

### Response Time Tracking
```javascript
// Frontend performance
console.time('API Request');
const response = await fetch('/api/endpoint');
console.timeEnd('API Request');
```

### Memory Usage
```python
# Backend monitoring
import psutil
process = psutil.Process()
memory_mb = process.memory_info().rss / 1024 / 1024
```

## 🚀 Production Preparation

### Environment Variables
```bash
# .env file
FLASK_ENV=production
FLASK_DEBUG=0
BACKEND_URL=https://api.yourserver.com
ML_MODEL_PATH=modelo/modelo.joblib
```

### Production Checklist
- [ ] Remove debug flags
- [ ] Configure production database
- [ ] Set up proper logging
- [ ] Configure HTTPS
- [ ] Set up monitoring
- [ ] Optimize static assets