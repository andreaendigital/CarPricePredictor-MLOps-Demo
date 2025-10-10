# Production Deployment

Complete guide for deploying the Car Price Prediction Platform to production environments.

## 🚀 Production Architecture

### Recommended Infrastructure
```mermaid
graph TB
    A[Load Balancer] --> B[Frontend Instances]
    A --> C[Backend API Instances]
    B --> C
    C --> D[Database]
    C --> E[ML Model Storage]
    F[Monitoring] --> A
    F --> B
    F --> C
```

### Infrastructure Requirements
| Component | Minimum | Recommended |
|-----------|---------|-------------|
| **CPU** | 2 cores | 4+ cores |
| **RAM** | 4GB | 8GB+ |
| **Storage** | 20GB | 50GB+ SSD |
| **Network** | 100Mbps | 1Gbps |
| **OS** | Ubuntu 20.04+ | Ubuntu 22.04 LTS |

## 🐳 Docker Production Deployment

### Production Docker Configuration
**File**: `docker-compose.prod.yml`
```yaml
version: '3.8'
services:
  backend:
    build: 
      context: ./backend
      dockerfile: Dockerfile.prod
    ports:
      - "5002:5002"
    environment:
      - FLASK_ENV=production
      - FLASK_DEBUG=0
    volumes:
      - ./data:/app/data
    restart: unless-stopped
    
  frontend:
    build:
      context: ./frontend  
      dockerfile: Dockerfile.prod
    ports:
      - "3000:3000"
    environment:
      - FLASK_ENV=production
      - BACKEND_URL=http://backend:5002
    depends_on:
      - backend
    restart: unless-stopped
    
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - frontend
      - backend
    restart: unless-stopped
```

### Production Dockerfiles

#### Backend Production Dockerfile
**File**: `backend/Dockerfile.prod`
```dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Create non-root user
RUN useradd -m -u 1000 appuser && chown -R appuser:appuser /app
USER appuser

# Production configuration
ENV FLASK_ENV=production
ENV FLASK_DEBUG=0

EXPOSE 5002

CMD ["gunicorn", "--bind", "0.0.0.0:5002", "--workers", "4", "app:app"]
```

#### Frontend Production Dockerfile
**File**: `frontend/Dockerfile.prod`
```dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Create non-root user
RUN useradd -m -u 1000 appuser && chown -R appuser:appuser /app
USER appuser

# Production configuration
ENV FLASK_ENV=production
ENV FLASK_DEBUG=0

EXPOSE 3000

CMD ["gunicorn", "--bind", "0.0.0.0:3000", "--workers", "2", "app:app"]
```

## 🌐 Nginx Configuration

### Reverse Proxy Setup
**File**: `nginx.conf`
```nginx
events {
    worker_connections 1024;
}

http {
    upstream backend {
        server backend:5002;
    }
    
    upstream frontend {
        server frontend:3000;
    }
    
    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
    
    server {
        listen 80;
        server_name your-domain.com;
        
        # Redirect HTTP to HTTPS
        return 301 https://$server_name$request_uri;
    }
    
    server {
        listen 443 ssl http2;
        server_name your-domain.com;
        
        # SSL Configuration
        ssl_certificate /etc/nginx/ssl/cert.pem;
        ssl_certificate_key /etc/nginx/ssl/key.pem;
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers HIGH:!aNULL:!MD5;
        
        # Frontend routes
        location / {
            proxy_pass http://frontend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
        
        # Backend API routes
        location /api/ {
            limit_req zone=api burst=20 nodelay;
            
            proxy_pass http://backend/;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            
            # CORS headers
            add_header Access-Control-Allow-Origin *;
            add_header Access-Control-Allow-Methods "GET, POST, OPTIONS";
            add_header Access-Control-Allow-Headers "Content-Type, Authorization";
        }
        
        # Static files caching
        location /static/ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
}
```

## ☁️ Cloud Platform Deployment

### AWS Deployment
```bash
# Using AWS ECS with Fargate
aws ecs create-cluster --cluster-name car-price-platform

# Create task definition
aws ecs register-task-definition --cli-input-json file://task-definition.json

# Create service
aws ecs create-service \
  --cluster car-price-platform \
  --service-name car-price-service \
  --task-definition car-price-task \
  --desired-count 2
```

### Google Cloud Platform
```bash
# Deploy to Google Cloud Run
gcloud run deploy car-price-backend \
  --image gcr.io/PROJECT-ID/backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated

gcloud run deploy car-price-frontend \
  --image gcr.io/PROJECT-ID/frontend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### Azure Container Instances
```bash
# Deploy to Azure
az container create \
  --resource-group car-price-rg \
  --name car-price-backend \
  --image your-registry/backend:latest \
  --ports 5002 \
  --environment-variables FLASK_ENV=production
```

## 🗄️ Database Configuration

### PostgreSQL Setup (Production)
```python
# Production database configuration
import os
from sqlalchemy import create_engine

DATABASE_URL = os.getenv('DATABASE_URL', 'postgresql://user:pass@localhost/carpricedb')

engine = create_engine(
    DATABASE_URL,
    pool_size=20,
    max_overflow=0,
    pool_pre_ping=True,
    pool_recycle=300
)
```

### Redis Caching
```python
# Redis configuration for caching
import redis
import json

redis_client = redis.Redis(
    host=os.getenv('REDIS_HOST', 'localhost'),
    port=int(os.getenv('REDIS_PORT', 6379)),
    db=0,
    decode_responses=True
)

def cache_prediction(key, prediction, ttl=3600):
    redis_client.setex(key, ttl, json.dumps(prediction))

def get_cached_prediction(key):
    cached = redis_client.get(key)
    return json.loads(cached) if cached else None
```

## 🔒 Security Configuration

### Environment Variables
```bash
# Production environment variables
export FLASK_ENV=production
export FLASK_DEBUG=0
export SECRET_KEY=your-secret-key-here
export DATABASE_URL=postgresql://user:pass@host/db
export REDIS_URL=redis://host:6379/0
export ML_MODEL_PATH=/app/models/modelo.joblib
```

### Security Headers
```python
from flask_talisman import Talisman

# Security headers
Talisman(app, {
    'force_https': True,
    'strict_transport_security': True,
    'content_security_policy': {
        'default-src': "'self'",
        'script-src': "'self' 'unsafe-inline'",
        'style-src': "'self' 'unsafe-inline'"
    }
})
```

### API Rate Limiting
```python
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

limiter = Limiter(
    app,
    key_func=get_remote_address,
    default_limits=["1000 per hour", "100 per minute"]
)

@app.route("/precio_actual")
@limiter.limit("10 per minute")
def precio_actual():
    # API endpoint with rate limiting
    pass
```

## 📊 Monitoring & Logging

### Application Monitoring
```python
# Prometheus metrics
from prometheus_flask_exporter import PrometheusMetrics

metrics = PrometheusMetrics(app)
metrics.info('app_info', 'Car Price Prediction Platform', version='1.0.0')

# Custom metrics
prediction_counter = metrics.counter(
    'predictions_total', 'Total predictions made',
    labels={'endpoint': lambda: request.endpoint}
)

response_time_histogram = metrics.histogram(
    'request_duration_seconds', 'Request duration',
    labels={'method': lambda: request.method, 'endpoint': lambda: request.endpoint}
)
```

### Centralized Logging
```python
import logging
from pythonjsonlogger import jsonlogger

# JSON logging for production
logHandler = logging.StreamHandler()
formatter = jsonlogger.JsonFormatter()
logHandler.setFormatter(formatter)
logger = logging.getLogger()
logger.addHandler(logHandler)
logger.setLevel(logging.INFO)

# Log prediction requests
@app.after_request
def log_request(response):
    logger.info({
        'method': request.method,
        'url': request.url,
        'status_code': response.status_code,
        'response_time': time.time() - g.start_time
    })
    return response
```

## 🚀 Deployment Pipeline

### CI/CD Production Pipeline
```yaml
# .github/workflows/deploy-production.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Build and push Docker images
      run: |
        docker build -t ${{ secrets.REGISTRY }}/backend:${{ github.sha }} ./backend
        docker build -t ${{ secrets.REGISTRY }}/frontend:${{ github.sha }} ./frontend
        docker push ${{ secrets.REGISTRY }}/backend:${{ github.sha }}
        docker push ${{ secrets.REGISTRY }}/frontend:${{ github.sha }}
    
    - name: Deploy to production
      run: |
        # Update production deployment
        kubectl set image deployment/backend backend=${{ secrets.REGISTRY }}/backend:${{ github.sha }}
        kubectl set image deployment/frontend frontend=${{ secrets.REGISTRY }}/frontend:${{ github.sha }}
```

### Blue-Green Deployment
```bash
# Blue-green deployment script
#!/bin/bash

# Deploy to green environment
docker-compose -f docker-compose.green.yml up -d

# Health check
curl -f http://green.your-domain.com/health || exit 1

# Switch traffic to green
# Update load balancer configuration

# Stop blue environment
docker-compose -f docker-compose.blue.yml down
```

## 📈 Performance Optimization

### Production Optimizations
```python
# Gunicorn configuration
bind = "0.0.0.0:5002"
workers = 4
worker_class = "gevent"
worker_connections = 1000
max_requests = 1000
max_requests_jitter = 100
timeout = 30
keepalive = 2
```

### Database Optimization
```sql
-- Database indexes for performance
CREATE INDEX idx_vehiculos_model_year ON vehiculos(model_year);
CREATE INDEX idx_vehiculos_age ON vehiculos(age);
CREATE INDEX idx_vehiculos_fuel_type ON vehiculos(fuel_type);
CREATE INDEX idx_vehiculos_timestamp ON vehiculos(timestamp);
```

## 🔄 Backup & Recovery

### Automated Backups
```bash
#!/bin/bash
# Backup script

# Database backup
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d_%H%M%S).sql

# Model backup
cp /app/models/modelo.joblib /backups/modelo_$(date +%Y%m%d).joblib

# Upload to cloud storage
aws s3 cp backup_*.sql s3://your-backup-bucket/
aws s3 cp /backups/modelo_*.joblib s3://your-backup-bucket/models/
```

### Disaster Recovery
```bash
# Recovery procedure
# 1. Restore database
psql $DATABASE_URL < latest_backup.sql

# 2. Restore ML model
cp modelo_backup.joblib /app/models/modelo.joblib

# 3. Restart services
docker-compose restart
```

## ✅ Production Checklist

### Pre-deployment
- [ ] Environment variables configured
- [ ] SSL certificates installed
- [ ] Database migrations applied
- [ ] Security headers enabled
- [ ] Rate limiting configured
- [ ] Monitoring setup complete
- [ ] Backup procedures tested

### Post-deployment
- [ ] Health checks passing
- [ ] Performance metrics normal
- [ ] Error rates acceptable
- [ ] SSL certificate valid
- [ ] Monitoring alerts configured
- [ ] Documentation updated