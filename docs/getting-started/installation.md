# Installation Guide

System requirements and installation instructions for the Car Price Prediction Platform.

## 📋 System Requirements

### Minimum Requirements
- **OS**: Windows 10, macOS 10.15+, or Linux (Ubuntu 18.04+)
- **Python**: 3.9 or higher
- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 1GB free space
- **Network**: Internet connection for dependencies

### Recommended Setup
- **Python**: 3.11 (latest stable)
- **RAM**: 8GB or more
- **CPU**: Multi-core processor
- **Storage**: SSD for better performance

## 🐍 Python Installation

### Windows
```bash
# Download from python.org or use winget
winget install Python.Python.3.11

# Verify installation
python --version
```

### macOS
```bash
# Using Homebrew (recommended)
brew install python@3.11

# Verify installation
python3 --version
```

### Linux (Ubuntu/Debian)
```bash
# Update package list
sudo apt update

# Install Python 3.11
sudo apt install python3.11 python3.11-pip python3.11-venv

# Verify installation
python3.11 --version
```

## 📦 Dependency Installation

### Core Dependencies
```bash
# Backend requirements
pip install flask==2.3.3 xgboost==2.1.3 flask-restx==1.3.0 flask-cors==4.0.0

# Frontend requirements  
pip install flask jinja2

# Development tools
pip install pytest black flake8
```

### Using Requirements Files
```bash
# Install backend dependencies
cd backend && pip install -r requirements.txt

# Install frontend dependencies
cd frontend && pip install -r requirements.txt
```

## 🔧 Environment Setup

### Virtual Environment (Recommended)
```bash
# Create virtual environment
python3 -m venv car-price-env

# Activate environment
# Windows:
car-price-env\Scripts\activate
# macOS/Linux:
source car-price-env/bin/activate

# Install dependencies
pip install --upgrade pip
pip install -r requirements.txt
```

### System-wide Installation
```bash
# Install globally (not recommended for development)
pip install -r backend/requirements.txt
pip install -r frontend/requirements.txt
```

## 🐳 Docker Installation (Optional)

### Docker Desktop
- **Windows/macOS**: Download from [docker.com](https://www.docker.com/products/docker-desktop)
- **Linux**: Follow [official installation guide](https://docs.docker.com/engine/install/)

### Verify Docker Installation
```bash
docker --version
docker-compose --version
```

## ✅ Verification

### Test Python Installation
```bash
python3 -c "import sys; print(f'Python {sys.version}')"
```

### Test Dependencies
```bash
python3 -c "import flask, xgboost; print('Dependencies OK')"
```

### Test Platform
```bash
# Clone repository
git clone https://github.com/andreaendigital/CarPricePredictor-MLOps-Demo.git
cd CarPricePredictor-MLOps-Demo

# Quick test
bash start-local.sh
```

## 🔧 Troubleshooting

### Common Issues

#### Python Version Conflicts
```bash
# Check Python versions
python --version
python3 --version

# Use specific version
python3.11 -m pip install requirements.txt
```

#### Permission Errors
```bash
# Use user installation
pip install --user package_name

# Or use virtual environment (recommended)
python3 -m venv venv && source venv/bin/activate
```

#### Missing Dependencies
```bash
# Update pip
pip install --upgrade pip

# Install missing packages
pip install flask xgboost flask-restx flask-cors
```

## 🚀 Next Steps

After successful installation:

1. **[Quick Start Guide](quick-start.md)** - Run the platform
2. **[Development Setup](../development/setup.md)** - Set up development environment
3. **[API Documentation](../api/endpoints.md)** - Explore the API