# System Components

Detailed breakdown of the Car Price Prediction Platform components and their interactions.

## 🎨 Frontend Components

### Web Interface (Port 3000)
**Technology**: Flask + Jinja2 + CSS3 + JavaScript

#### Core Files
```
frontend/
├── app.py              # Flask web server
├── templates/
│   ├── layout.html     # Base template
│   └── index.html      # Main interface
├── static/
│   ├── css/style.css   # Styling
│   └── js/app.js       # Client logic
└── api/routes.py       # Internal routes
```

#### Key Features
- **3D Car Animation**: CSS3 transforms and keyframes
- **Real-time Validation**: JavaScript form validation
- **Responsive Design**: Mobile-first CSS Grid/Flexbox
- **API Integration**: Fetch API for backend communication

### Frontend Architecture
```mermaid
graph TB
    A[User Interface] --> B[Form Handler]
    B --> C[Validation Layer]
    C --> D[API Client]
    D --> E[Backend API]
    E --> D
    D --> F[Response Handler]
    F --> G[UI Update]
```

## 🚀 Backend Components

### ML API Server (Port 5002)
**Technology**: Flask + XGBoost + CORS

#### Core Files
```
backend/
├── app.py              # Main API server
├── modelo/
│   └── modelo.joblib   # XGBoost model
├── vehiculos.json      # Data storage
└── requirements.txt    # Dependencies
```

#### API Endpoints
- **`/precio_actual`**: Current price prediction
- **`/prediccion_futura`**: Future price forecasting
- **`/publicar_vehiculo`**: Vehicle marketplace publishing

### Backend Architecture
```mermaid
graph TB
    A[API Request] --> B[Parameter Validation]
    B --> C[Feature Processing]
    C --> D[ML Model]
    D --> E[Prediction Logic]
    E --> F[Response Formatting]
    F --> G[JSON Response]
    
    H[Fallback Calculator] --> E
    I[Data Storage] --> E
```

## 📚 Documentation Components

### API Documentation Server (Port 5004)
**Technology**: Swagger + ReDoc + Flask-RESTX

#### Documentation Formats
- **Swagger UI**: Interactive API testing
- **ReDoc**: Professional documentation theme
- **RapiDoc**: Modern interactive docs
- **Stoplight Elements**: Enterprise documentation
- **Scalar**: Elegant API documentation

### Documentation Architecture
```mermaid
graph TB
    A[OpenAPI Spec] --> B[Swagger UI]
    A --> C[ReDoc]
    A --> D[RapiDoc]
    A --> E[Documentation Menu]
    
    F[Flask-RESTX] --> A
    G[API Decorators] --> F
```

## 🤖 Machine Learning Components

### XGBoost Model
**File**: `backend/modelo/modelo.joblib`

#### Model Features
```python
features = [
    'model_year',    # Vehicle model year
    'age',           # Vehicle age in years  
    'fuel_type',     # Fuel type (encoded)
    'transmission',  # Transmission type (encoded)
    'clean_title'    # Title status (0/1)
]
```

#### Prediction Pipeline
```mermaid
graph LR
    A[Raw Input] --> B[Feature Encoding]
    B --> C[XGBoost Model]
    C --> D[Price Prediction]
    
    E[Fallback Rules] --> D
```

### Fallback System
When ML model is unavailable:
```python
def calcular_precio_fallback(model_year, age, fuel_type, transmission, clean_title):
    base_price = 20000000  # Base price
    
    # Age depreciation
    depreciation = age * 0.15
    
    # Fuel type adjustment
    fuel_multiplier = {
        'Electric': 1.3,
        'Hybrid': 1.2, 
        'Gasoline': 1.0,
        'Diesel': 0.9
    }
    
    # Calculate final price
    price = base_price * (1 - depreciation) * fuel_multiplier.get(fuel_type, 1.0)
    return max(price, 5000000)  # Minimum price
```

## 🔄 Data Flow Components

### Request Processing Flow
```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant M as ML Model
    participant S as Storage
    
    U->>F: Submit form
    F->>F: Validate input
    F->>B: API request
    B->>B: Process parameters
    B->>M: Get prediction
    M->>B: Return result
    B->>S: Store data (optional)
    B->>F: JSON response
    F->>U: Display result
```

### Error Handling Flow
```mermaid
graph TB
    A[API Request] --> B{Valid Parameters?}
    B -->|No| C[400 Bad Request]
    B -->|Yes| D{Model Available?}
    D -->|No| E[Fallback Calculation]
    D -->|Yes| F[ML Prediction]
    E --> G[Success Response]
    F --> G
    F -->|Error| H[500 Server Error]
```

## 🗄️ Storage Components

### File-based Storage
**Purpose**: Demo/development data persistence

#### Data Files
- **`vehiculos.json`**: Published vehicles storage
- **`modelo.joblib`**: Serialized ML model
- **Static assets**: CSS, JS, images

### Storage Structure
```json
{
  "vehiculos": [
    {
      "id": "vh_timestamp_hash",
      "model_year": 2020,
      "age": 4,
      "fuel_type": "Gasoline",
      "transmission": "Automatic", 
      "clean_title": 1,
      "precio": 25000000,
      "timestamp": "2024-01-01T12:00:00Z"
    }
  ]
}
```

## 🔧 Configuration Components

### Environment Configuration
```python
# Backend configuration
class Config:
    DEBUG = True
    HOST = "0.0.0.0"
    PORT = 5002
    CORS_ORIGINS = ["http://localhost:3000"]
    MODEL_PATH = "modelo/modelo.joblib"
    DATA_FILE = "vehiculos.json"

# Frontend configuration  
class FrontendConfig:
    DEBUG = True
    HOST = "0.0.0.0"
    PORT = 3000
    BACKEND_URL = "http://localhost:5002"
```

### CORS Configuration
```python
from flask_cors import CORS

# Enable cross-origin requests
CORS(app, origins=[
    "http://localhost:3000",  # Frontend
    "http://127.0.0.1:3000"   # Alternative localhost
])
```

## 🧪 Testing Components

### Test Structure
```
tests/
├── test_backend.py      # Backend API tests
├── test_integration.py  # End-to-end tests
└── frontend/tests/      # Frontend tests
    ├── test_api_endpoints.py
    └── test_logic_unit.py
```

### Test Categories
- **Unit Tests**: Individual function testing
- **Integration Tests**: Service interaction testing
- **API Tests**: Endpoint validation
- **UI Tests**: Frontend component testing

## 🔒 Security Components

### Input Validation
```python
def validate_parameters(params):
    required = ['model_year', 'age', 'fuel_type', 'transmission', 'clean_title']
    
    for param in required:
        if param not in params:
            raise ValueError(f"Missing parameter: {param}")
    
    # Type and range validation
    if not (1900 <= int(params['model_year']) <= 2030):
        raise ValueError("Invalid model year")
```

### Error Handling
```python
@app.errorhandler(400)
def bad_request(error):
    return jsonify({
        'error': 'Bad Request',
        'message': str(error),
        'timestamp': datetime.now().isoformat()
    }), 400
```