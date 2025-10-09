# Installation Guide

Detailed installation instructions for the Car Price Prediction Platform.

## System Requirements

### Minimum Requirements
- **OS**: Windows 10, macOS 10.14+, or Linux (Ubuntu 18.04+)
- **Python**: 3.9 or higher
- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 2GB free space
- **Network**: Internet connection for dependencies

### Recommended Requirements
- **OS**: Latest stable versions
- **Python**: 3.11 (latest stable)
- **RAM**: 16GB for development
- **Storage**: 10GB free space (includes Docker images)
- **CPU**: Multi-core processor for faster builds

## Installation Methods

### Method 1: Quick Install (Recommended)

**For most users - automated setup:**

```bash
# Clone and setup in one go
git clone https://github.com/andreaendigital/CarPricePredictor-MLOps-Demo.git
cd CarPricePredictor-MLOps-Demo
bash start-local.sh
```

### Method 2: Manual Installation

**For developers who want control:**

#### Step 1: Clone Repository

```bash
git clone https://github.com/andreaendigital/CarPricePredictor-MLOps-Demo.git
cd CarPricePredictor-MLOps-Demo
```

#### Step 2: Python Environment Setup

=== "Using venv (Recommended)"

    ```bash
    # Create virtual environment
    python3 -m venv venv
    
    # Activate virtual environment
    # On macOS/Linux:
    source venv/bin/activate
    # On Windows:
    venv\Scripts\activate
    ```

=== "Using conda"

    ```bash
    # Create conda environment
    conda create -n carprice python=3.11
    conda activate carprice
    ```

#### Step 3: Install Dependencies

```bash
# Backend dependencies
cd backend
pip install -r requirements.txt
cd ..

# Frontend dependencies
cd frontend
pip install -r requirements.txt
cd ..

# Development dependencies (optional)
pip install black flake8 pytest pytest-cov
```

#### Step 4: Verify Installation

```bash
# Test backend
cd backend
python3 -c "import flask, xgboost; print('Backend dependencies OK')"

# Test frontend
cd ../frontend
python3 -c "import flask; print('Frontend dependencies OK')"
```

### Method 3: Docker Installation

**For containerized deployment:**

#### Prerequisites
- Docker Desktop installed
- Docker Compose available

#### Setup

```bash
# Clone repository
git clone https://github.com/andreaendigital/CarPricePredictor-MLOps-Demo.git
cd CarPricePredictor-MLOps-Demo

# Build and run containers
docker-compose up -d

# Check container status
docker-compose ps
```

## Platform-Specific Instructions

### macOS Installation

#### Using Homebrew

```bash
# Install Python 3.11
brew install python@3.11

# Install Git (if not already installed)
brew install git

# Clone and setup project
git clone https://github.com/andreaendigital/CarPricePredictor-MLOps-Demo.git
cd CarPricePredictor-MLOps-Demo
bash start-local.sh
```

#### Troubleshooting macOS

**Xcode Command Line Tools**:
```bash
xcode-select --install
```

**Permission Issues**:
```bash
# Use --user flag for pip
pip install --user -r backend/requirements.txt
```

### Windows Installation

#### Using Windows Subsystem for Linux (WSL)

```bash
# Install WSL2 with Ubuntu
wsl --install

# In WSL terminal:
sudo apt update
sudo apt install python3 python3-pip git
git clone https://github.com/andreaendigital/CarPricePredictor-MLOps-Demo.git
cd CarPricePredictor-MLOps-Demo
bash start-local.sh
```

#### Native Windows

```cmd
# Install Python from python.org
# Install Git from git-scm.com

# Clone repository
git clone https://github.com/andreaendigital/CarPricePredictor-MLOps-Demo.git
cd CarPricePredictor-MLOps-Demo

# Create virtual environment
python -m venv venv
venv\Scripts\activate

# Install dependencies
pip install -r backend\requirements.txt
pip install -r frontend\requirements.txt
```

### Linux Installation

#### Ubuntu/Debian

```bash
# Update system
sudo apt update

# Install Python and dependencies
sudo apt install python3 python3-pip python3-venv git

# Clone and setup
git clone https://github.com/andreaendigital/CarPricePredictor-MLOps-Demo.git
cd CarPricePredictor-MLOps-Demo
bash start-local.sh
```

#### CentOS/RHEL/Fedora

```bash
# Install Python and Git
sudo dnf install python3 python3-pip git

# Clone and setup
git clone https://github.com/andreaendigital/CarPricePredictor-MLOps-Demo.git
cd CarPricePredictor-MLOps-Demo
bash start-local.sh
```

## Development Environment Setup

### IDE Configuration

#### Visual Studio Code

**Recommended Extensions**:
- Python
- Pylance
- Black Formatter
- GitLens
- REST Client

**Settings** (`.vscode/settings.json`):
```json
{
    "python.defaultInterpreterPath": "./venv/bin/python",
    "python.formatting.provider": "black",
    "python.linting.enabled": true,
    "python.linting.flake8Enabled": true
}
```

#### PyCharm

**Configuration**:
1. Open project directory
2. Configure Python interpreter to use virtual environment
3. Enable Black formatter in settings
4. Configure Flake8 as code inspector

### Git Configuration

```bash
# Configure Git (first time only)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Set up pre-commit hooks (optional)
pip install pre-commit
pre-commit install
```

## Verification & Testing

### Quick Health Check

```bash
# Start services
bash start-local.sh

# In another terminal, test endpoints
curl http://localhost:3000  # Frontend
curl http://localhost:5002  # Backend API
curl http://localhost:5004  # Documentation
```

### Run Test Suite

```bash
# Backend tests
cd backend
python -m pytest ../tests/test_backend.py -v

# Frontend tests
cd ../frontend
python -m pytest tests/ -v

# Integration tests
cd ..
python -m pytest tests/test_integration.py -v
```

### Performance Check

```bash
# Test API response time
time curl "http://localhost:5002/precio_actual?model_year=2020&age=4&fuel_type=Gasoline&transmission=Automatic&clean_title=1"
```

## Troubleshooting

### Common Issues

#### Port Conflicts

```bash
# Check port usage
netstat -tulpn | grep :3000
netstat -tulpn | grep :5002

# Kill processes if needed
sudo kill -9 $(lsof -t -i:3000)
```

#### Python Version Issues

```bash
# Check Python version
python3 --version

# Use specific Python version
python3.11 -m venv venv
```

#### Permission Errors

```bash
# Fix pip permissions (macOS/Linux)
pip install --user package_name

# Fix directory permissions
chmod -R 755 CarPricePredictor-MLOps-Demo
```

#### Missing Dependencies

```bash
# Reinstall all dependencies
pip install --force-reinstall -r backend/requirements.txt
pip install --force-reinstall -r frontend/requirements.txt
```

### Getting Help

If you encounter issues:

1. **Check logs**: Look at terminal output for error messages
2. **Verify requirements**: Ensure all system requirements are met
3. **Clean install**: Delete and re-clone the repository
4. **GitHub Issues**: Report bugs on the project repository
5. **Documentation**: Check other sections of this documentation

## Next Steps

After successful installation:

1. **Quick Start**: Follow the [Quick Start Guide](quick-start.md)
2. **Configuration**: Review [Configuration Options](configuration.md)
3. **Development**: Set up [Development Environment](../development/setup.md)
4. **API Usage**: Explore [API Documentation](../api/endpoints.md)

!!! success "Installation Complete!"
    
    Your Car Price Prediction Platform is now installed and ready to use!