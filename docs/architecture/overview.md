# System Architecture

Overview of the Car Price Prediction Platform architecture and design decisions.

## 🏗️ High-Level Architecture

```mermaid
graph TB
    subgraph "Car Price Prediction Platform"
        A[🎨 Frontend Web Interface<br/>Port 3000<br/>Flask + Jinja2] 
        B[🚀 Backend ML API<br/>Port 5002<br/>Flask + XGBoost]
        C[📚 Documentation Server<br/>Port 5004<br/>Swagger + ReDoc]
    end
    
    A -->|API Calls| B
    A -.->|Optional| C
    
    D[👤 Users] --> A
    E[🔧 Developers] --> C
```

## 📊 Service Breakdown

| Service | Port | Technology | Responsibility |
|---------|------|------------|----------------|
| **Frontend** | 3000 | Flask + Jinja2 + CSS3 | User interface, form handling |
| **Backend** | 5002 | Flask + XGBoost + CORS | ML predictions, data processing |
| **Documentation** | 5004 | Swagger + ReDoc | API documentation |

## 🔄 Data Flow

### Price Prediction Flow
```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant M as ML Model
    
    U->>F: Fill car details form
    F->>B: POST /precio_actual
    B->>M: Process features
    M->>B: Return prediction
    B->>F: JSON response
    F->>U: Display price
```

## 🗂️ Project Structure

```
📁 Car Price Prediction Platform
├── 🎨 frontend/          # Web Interface (Port 3000)
│   ├── templates/        # HTML templates
│   ├── static/          # CSS, JS, images
│   ├── api/             # Flask routes
│   └── tests/           # Frontend tests
├── 🚀 backend/          # ML API (Port 5002)
│   ├── app.py           # Main API server
│   ├── modelo/          # XGBoost model
│   └── vehiculos.json   # Data storage
└── 📚 docs/             # Documentation
```

## 🔧 Technology Choices

### Backend Stack
- **Flask**: Lightweight web framework
- **XGBoost**: High-performance ML algorithm
- **Flask-CORS**: Cross-origin support
- **Joblib**: Model serialization

### Frontend Stack
- **Flask + Jinja2**: Server-side rendering
- **CSS3**: Modern styling and animations
- **JavaScript**: Client-side interactions
- **Fetch API**: Backend communication

### Documentation
- **Swagger/OpenAPI**: Interactive API docs
- **ReDoc**: Professional documentation theme
- **MkDocs**: Static site generation

## 🔒 Security Considerations

- **CORS Configuration**: Controlled cross-origin access
- **Input Validation**: Server-side parameter validation
- **Error Handling**: Secure error messages
- **No Authentication**: Demo platform (not production-ready)

## 📈 Scalability Design

### Current Architecture
- **File-based storage**: JSON files for demo purposes
- **Single-instance deployment**: Local development focus
- **Synchronous processing**: Direct API calls

### Production Considerations
- **Database integration**: PostgreSQL/MongoDB
- **Load balancing**: Multiple backend instances
- **Caching layer**: Redis for frequent predictions
- **Async processing**: Celery for batch operations

## 🧪 Testing Architecture

### Test Strategy
- **Unit Tests**: Individual component testing
- **Integration Tests**: Service-to-service communication
- **API Tests**: Endpoint validation
- **Coverage Reports**: Code quality metrics

### Test Structure
```
tests/
├── test_backend.py      # Backend API tests
├── test_integration.py  # End-to-end tests
└── frontend/tests/      # Frontend-specific tests
```

## 🚀 Deployment Architecture

### Development Environment
- **Local services**: Direct Python execution
- **Port mapping**: 3000 (Frontend), 5002 (Backend), 5004 (Docs)
- **Hot reload**: Development mode enabled

### Production Deployment
- **Containerization**: Docker containers
- **Reverse proxy**: Nginx for load balancing
- **Process management**: Gunicorn/uWSGI
- **Monitoring**: Application performance monitoring

## 🔄 CI/CD Pipeline

```mermaid
graph LR
    A[Code Push] --> B[GitHub Actions]
    B --> C[Run Tests]
    C --> D[Code Quality]
    D --> E[Build Images]
    E --> F[Deploy]
```

### Pipeline Stages
1. **Test & Quality**: pytest, Black, Flake8
2. **Build**: Docker image creation
3. **Deploy**: Environment-specific deployment

## 📊 Performance Characteristics

### Response Times
- **Current Price Prediction**: < 100ms
- **Future Price Prediction**: < 200ms
- **Vehicle Publishing**: < 50ms

### Resource Usage
- **Memory**: ~50MB per service
- **CPU**: Minimal (single-threaded)
- **Storage**: < 10MB (model + data)

## 🔮 Future Enhancements

### Planned Improvements
- **Database integration**: Replace JSON storage
- **Authentication system**: User management
- **Real-time updates**: WebSocket integration
- **Batch processing**: Async prediction jobs
- **Monitoring dashboard**: System health metrics