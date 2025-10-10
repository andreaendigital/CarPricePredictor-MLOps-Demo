# Car Price Prediction Platform

**Full-stack MLOps platform** for automotive price prediction with XGBoost machine learning.

## 🎯 Overview

Professional ML platform featuring:
- Real-time vehicle price predictions
- Future price forecasting with depreciation modeling
- Modern web interface with 3D animations
- Enterprise-grade API documentation

## 🏗️ Architecture

```mermaid
graph TB
    A[🎨 Frontend<br/>Port 3000] --> B[🚀 Backend API<br/>Port 5002]
    A -.-> C[📚 Documentation<br/>Port 5004]
```

| Service | Technology | Purpose |
|---------|------------|---------|
| **Frontend** | Flask + CSS3 | User interface |
| **Backend** | Flask + XGBoost | ML predictions |
| **Docs** | Swagger + ReDoc | API documentation |

## 🚀 Quick Start

```bash
git clone https://github.com/andreaendigital/CarPricePredictor-MLOps-Demo.git
cd CarPricePredictor-MLOps-Demo
bash start-local.sh
```

**Access:**
- Web App: [localhost:3000](http://localhost:3000)
- API: [localhost:5002](http://localhost:5002)
- Docs: [localhost:5004](http://localhost:5004)

## 📋 Features

### Frontend
- 3D car animations
- Real-time predictions
- Responsive design
- Form validation

### Backend
- XGBoost ML model
- RESTful API
- CORS support
- Fallback calculations

### Quality
- Automated testing (Unit + Integration)
- CI/CD with GitHub Actions
- Code formatting (Black + Flake8)
- Multiple documentation formats

## 🌟 Navigation

- **[Quick Start](getting-started/quick-start.md)** - Setup in minutes
- **[Architecture](architecture/overview.md)** - System design
- **[API Docs](api/endpoints.md)** - ML endpoints
- **[Development](development/setup.md)** - Dev environment
- **[Deployment](deployment/production.md)** - Production setup

---

**Project Lead**: Jose Rubio | **Methodology**: SCRUM/Agile | **Quality**: Enterprise-grade