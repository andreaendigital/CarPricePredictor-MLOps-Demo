# CI/CD Pipeline

Comprehensive guide to our automated Continuous Integration and Continuous Deployment pipeline.

## Pipeline Overview

Our GitHub Actions workflow ensures code quality and enables automated deployment across multiple environments.

```mermaid
graph LR
    A[Code Push] --> B[Test & Quality]
    B --> C[Build Images]
    C --> D{Branch?}
    D -->|develop/SCRUM-*| E[Deploy Dev]
    D -->|main| F[Deploy Prod]
    B --> G[Coverage Reports]
    B --> H[Quality Gates]
```

## Workflow Configuration

**File**: `.github/workflows/ci-cd.yml`

**Triggers**:
- Push to `main`, `develop`, `feature/*`, `SCRUM-*` branches
- Pull requests to `main` and `develop`

**Matrix Testing**: Python 3.9 and 3.11

## Pipeline Stages

### 1. 🧪 Test & Quality Stage

**Purpose**: Ensure code quality and functionality

**Steps**:

1. **Environment Setup**
   ```yaml
   - uses: actions/checkout@v4
   - uses: actions/setup-python@v4
     with:
       python-version: ${{ matrix.python-version }}
   ```

2. **Dependency Installation**
   ```bash
   pip install flake8 pytest pytest-cov black requests
   pip install -r backend/requirements.txt
   pip install -r frontend/requirements.txt
   ```

3. **Code Quality Checks**
   ```bash
   # Code formatting validation
   black --check backend/ frontend/
   
   # Linting with flake8
   flake8 backend/ frontend/ --count --select=E9,F63,F7,F82
   flake8 backend/ frontend/ --max-complexity=10 --max-line-length=127
   ```

4. **Testing Suite**
   ```bash
   # Backend tests
   cd backend && python -m pytest ../tests/test_backend.py -v --cov=.
   
   # Frontend tests
   cd frontend && python -m pytest tests/ -v --cov=.
   
   # Integration tests
   python -m pytest tests/test_integration.py -v
   ```

### 2. 🐳 Build Images Stage *(Currently Disabled)*

**Purpose**: Docker containerization for deployment

**Status**: Temporarily disabled due to organization permissions

**Configuration**:
```yaml
build:
  name: 🐳 Build Images
  needs: test
  runs-on: ubuntu-latest
  if: github.event_name == 'push'
```

**Images Built**:
- Backend: `ghcr.io/andreaendigital/carpriceprediction-backend`
- Frontend: `ghcr.io/andreaendigital/carpriceprediction-frontend`

### 3. 🚀 Deploy to Development

**Triggers**: 
- `develop` branch
- `SCRUM-*` branches (like current `SCRUM-90`)

**Environment**: `development`

**Purpose**: Testing new features before production

**Steps**:
```yaml
deploy-dev:
  name: 🚀 Deploy to Development
  needs: test
  runs-on: ubuntu-latest
  if: github.ref == 'refs/heads/develop' || startsWith(github.ref, 'refs/heads/SCRUM-')
  environment: development
```

### 4. 🌟 Deploy to Production

**Triggers**: Only `main` branch

**Environment**: `production`

**Requirements**: 
- All tests must pass
- Manual approval required

**Steps**:
```yaml
deploy-prod:
  name: 🌟 Deploy to Production
  needs: test
  runs-on: ubuntu-latest
  if: github.ref == 'refs/heads/main'
  environment: production
```

## Quality Gates

All the following must pass for deployment:

### ✅ Code Quality
- **Black formatting**: Code must be properly formatted
- **Flake8 linting**: No critical linting errors
- **Complexity**: Maximum complexity of 10
- **Line length**: Maximum 127 characters

### ✅ Testing Requirements
- **Backend tests**: All unit tests pass
- **Frontend tests**: All component tests pass
- **Integration tests**: End-to-end workflow validation
- **Coverage**: Test coverage reports generated

### ✅ Security & Standards
- **No critical vulnerabilities**: Security scanning
- **Dependency checks**: Up-to-date dependencies
- **Code standards**: Professional coding practices

## Branch Strategy

| Branch Pattern | Deployment Target | Purpose |
|----------------|-------------------|---------|
| `main` | Production | Stable, production-ready code |
| `develop` | Development | Integration branch for features |
| `SCRUM-*` | Development | Sprint-specific feature branches |
| `feature/*` | Development | Individual feature development |

## Environment Configuration

### Development Environment
- **Purpose**: Testing and validation
- **Database**: Test data
- **Logging**: Debug level
- **Security**: Relaxed for testing

### Production Environment
- **Purpose**: Live application
- **Database**: Production data
- **Logging**: Error level only
- **Security**: Full security measures
- **Monitoring**: Comprehensive monitoring

## Pipeline Status

Current pipeline status for different branches:

=== "SCRUM-90 (Current)"
    
    **Status**: ✅ Passing  
    **Target**: Development Environment  
    **Last Run**: Latest commit  
    **Tests**: All passing  

=== "develop"
    
    **Status**: ✅ Ready  
    **Target**: Development Environment  
    **Merge**: Ready for features  

=== "main"
    
    **Status**: 🔒 Protected  
    **Target**: Production Environment  
    **Requires**: PR approval + all tests passing  

## Monitoring & Notifications

### GitHub Actions Dashboard
- **Location**: Repository → Actions tab
- **Features**: Real-time status, logs, artifacts
- **History**: Complete run history and trends

### Notifications
- **Email**: On failure or success (configurable)
- **Slack**: Integration available
- **GitHub**: PR status checks

## Troubleshooting

### Common Issues

**1. Test Failures**
```bash
# Run tests locally first
python -m pytest tests/ -v
```

**2. Formatting Issues**
```bash
# Fix formatting
python -m black backend/ frontend/
```

**3. Linting Errors**
```bash
# Check linting
flake8 backend/ frontend/
```

**4. Docker Build Failures**
- Currently disabled due to permissions
- Will be re-enabled with proper organization setup

### Pipeline Debugging

**View Logs**:
1. Go to Actions tab in GitHub
2. Click on the failed workflow
3. Expand the failed step
4. Review detailed logs

**Local Testing**:
```bash
# Run the same commands locally
pip install flake8 pytest pytest-cov black requests
black --check backend/ frontend/
flake8 backend/ frontend/
python -m pytest tests/ -v
```

## Future Enhancements

### Planned Improvements
- [ ] **Docker deployment**: Re-enable when permissions resolved
- [ ] **Performance testing**: Add load testing stage
- [ ] **Security scanning**: Integrate security tools
- [ ] **Automated releases**: Tag-based releases
- [ ] **Multi-cloud deployment**: AWS/Azure support

!!! info "Pipeline Evolution"
    
    Our CI/CD pipeline continuously evolves to meet project needs. Check back for updates and new features.