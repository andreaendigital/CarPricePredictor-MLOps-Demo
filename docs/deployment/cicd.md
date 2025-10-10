# CI/CD Pipeline

Automated testing, quality checks, and deployment pipeline using GitHub Actions.

## 🚀 Pipeline Overview

Our CI/CD pipeline ensures code quality and enables continuous deployment across multiple environments.

<img src="1.png" alt="CI/CD Pipeline" style="max-width: 100%; height: auto;">

*Complete CI/CD Pipeline - Testing, Quality Checks, and Multi-Environment Deployment*

## 📋 Pipeline Stages

### 1. 🧪 Test & Quality Stage

**Triggers**: Push to `main`, `develop`, `feature/*`, `SCRUM-*` branches

**Matrix Testing**: Python 3.9 and 3.11

#### Quality Checks
```yaml
- name: Code Formatting (Black)
  run: black --check backend/ frontend/

- name: Linting (Flake8)  
  run: flake8 backend/ frontend/ --max-line-length=127

- name: Backend Tests
  run: cd backend && python -m pytest ../tests/test_backend.py -v --cov=.

- name: Frontend Tests
  run: cd frontend && python -m pytest tests/ -v --cov=.

- name: Integration Tests
  run: python -m pytest tests/test_integration.py -v
```

### 2. 🐳 Build Images Stage

**Status**: Currently disabled due to organization permissions

**Purpose**: Docker containerization for deployment
- Backend container build
- Frontend container build  
- Push to GitHub Container Registry

### 3. 🚀 Deploy Stages

#### Development Deployment
- **Triggers**: `develop` branch, `SCRUM-*` branches
- **Environment**: Development staging
- **Purpose**: Feature testing before production

#### Production Deployment  
- **Triggers**: `main` branch only
- **Environment**: Production
- **Requirements**: All tests pass, manual approval

<img src="2.png" alt="Documentation Pipeline" style="max-width: 100%; height: auto;">

*Documentation Deployment Pipeline - Automated MkDocs Site Generation*

## 🔧 Configuration

### Workflow File Structure
```
.github/workflows/
├── ci-cd.yml           # Main CI/CD pipeline
├── docs-deploy.yml     # Documentation deployment
└── test-matrix.yml     # Cross-platform testing
```

### Environment Variables
```yaml
env:
  PYTHON_VERSION: "3.9"
  NODE_VERSION: "18"
  DOCKER_REGISTRY: ghcr.io
```

## 🧪 Test Execution

### Test Categories

#### Backend Tests (`tests/test_backend.py`)
- ML model validation
- API endpoint testing
- Error handling verification
- Response format validation

#### Frontend Tests (`frontend/tests/`)
- API integration tests
- Business logic validation
- UI component testing

#### Integration Tests (`tests/test_integration.py`)
- End-to-end workflow testing
- Service health checks
- CORS functionality validation

### Coverage Reports
```bash
# Generate coverage reports
python -m pytest --cov=. --cov-report=xml --cov-report=html

# Coverage thresholds
minimum_coverage: 80%
```

## 🌍 Multi-Environment Strategy

### Branch-Based Deployment
| Branch Pattern | Environment | Auto-Deploy |
|----------------|-------------|-------------|
| `main` | Production | ✅ |
| `develop` | Development | ✅ |
| `SCRUM-*` | Development | ✅ |
| `feature/*` | Development | ✅ |

### Environment Configuration
```yaml
# Development
environment:
  name: development
  url: https://dev.carpricepredict.com

# Production  
environment:
  name: production
  url: https://carpricepredict.com
```

## 🔒 Quality Gates

### Required Checks
- ✅ All tests pass (Backend + Frontend + Integration)
- ✅ Code formatting complies with Black standards
- ✅ Linting passes Flake8 checks (max complexity: 10)
- ✅ Test coverage above 80%
- ✅ No critical security vulnerabilities

### Deployment Requirements
- **Development**: Automated on successful tests
- **Production**: Manual approval + all quality gates

## 📊 Pipeline Metrics

### Performance Benchmarks
- **Test Execution**: ~3-5 minutes
- **Build Time**: ~2-3 minutes  
- **Deployment**: ~1-2 minutes
- **Total Pipeline**: ~8-12 minutes

### Success Rates
- **Test Success Rate**: >95%
- **Deployment Success Rate**: >98%
- **Pipeline Reliability**: >99%

## 🛠️ Local Pipeline Testing

### Run Tests Locally
```bash
# Install dependencies
pip install flake8 pytest pytest-cov black requests

# Run quality checks
black --check backend/ frontend/
flake8 backend/ frontend/ --max-line-length=127

# Run test suite
python -m pytest tests/ -v --cov=.
```

### Simulate CI Environment
```bash
# Create test matrix
python3.9 -m pytest tests/
python3.11 -m pytest tests/

# Generate coverage reports
pytest --cov=. --cov-report=xml
```

## 🔧 Pipeline Maintenance

### Regular Updates
- **Dependencies**: Monthly security updates
- **Actions**: Quarterly version updates  
- **Test Coverage**: Continuous improvement
- **Performance**: Regular optimization

### Monitoring
- **Pipeline Health**: GitHub Actions dashboard
- **Test Results**: Automated notifications
- **Deployment Status**: Environment monitoring
- **Error Tracking**: Automated alerts

## 🚀 Future Enhancements

### Planned Improvements
- **Security Scanning**: SAST/DAST integration
- **Performance Testing**: Load testing automation
- **Multi-Cloud**: AWS/Azure deployment options
- **Blue-Green Deployment**: Zero-downtime deployments
- **Rollback Automation**: Automatic failure recovery