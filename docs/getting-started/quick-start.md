---
title: Platform Quick Start
description: Deploy the AutoML Intelligence Platform in under 5 minutes with enterprise-grade setup
tags:
  - Quick Start
  - Enterprise
  - Setup
---

# :material-rocket-launch: Platform Quick Start

!!! success "Enterprise Ready in 5 Minutes"
    Get your **AutoML Intelligence Platform** running with production-grade configuration and enterprise security standards.

## :material-check-circle: **Prerequisites**

<div class="grid cards" markdown>

-   :material-language-python: **Python 3.9+**

    ---
    
    Latest Python runtime with pip package manager
    
    ```bash
    python --version  # Verify 3.9+
    ```

-   :material-docker: **Docker Engine**

    ---
    
    Container orchestration for microservices deployment
    
    ```bash
    docker --version  # Verify installation
    ```

-   :material-kubernetes: **Kubernetes** *(Optional)*

    ---
    
    For enterprise-scale orchestration and auto-scaling
    
    ```bash
    kubectl version --client
    ```

-   :material-git: **Git & Modern Browser**

    ---
    
    Version control and web interface access
    
    Chrome, Firefox, Safari, or Edge

</div>

---

## :material-lightning-bolt: **Instant Deployment Options**

=== ":material-docker: Docker Compose (Recommended)"

    **Production-ready stack with monitoring and security**
    
    ```bash
    # Clone enterprise repository
    git clone https://github.com/andreaendigital/CarPricePredictor-MLOps-Demo.git
    cd CarPricePredictor-MLOps-Demo
    
    # Launch complete platform stack
    make run-dev
    
    # Verify deployment
    docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
    ```
    
    !!! tip "Enterprise Features Included"
        - Load balancing with Nginx
        - Redis caching layer
        - Prometheus monitoring
        - Grafana dashboards
        - SSL/TLS termination

=== ":material-kubernetes: Kubernetes"

    **Enterprise-scale orchestration with auto-scaling**
    
    ```bash
    # Deploy to Kubernetes cluster
    kubectl apply -f k8s/namespace.yaml
    kubectl apply -f k8s/
    
    # Verify deployment status
    kubectl get pods -n automl-platform
    kubectl get services -n automl-platform
    
    # Access via LoadBalancer
    kubectl get ingress -n automl-platform
    ```
    
    !!! info "Kubernetes Features"
        - Horizontal Pod Autoscaling (HPA)
        - Persistent Volume Claims (PVC)
        - Network Policies
        - Resource Quotas
        - RBAC Security

=== ":material-cloud: Cloud Native"

    **Multi-cloud deployment with Terraform**
    
    ```bash
    # Initialize Terraform workspace
    cd terraform/
    terraform init
    
    # Plan deployment
    terraform plan -var="environment=production"
    
    # Deploy to cloud provider
    terraform apply -auto-approve
    
    # Get deployment outputs
    terraform output platform_urls
    ```
    
    !!! note "Supported Providers"
        - **AWS**: EKS, ECS Fargate, Lambda
        - **GCP**: GKE, Cloud Run, Cloud Functions  
        - **Azure**: AKS, Container Instances
        - **Multi-cloud**: Consistent deployment

---

## :material-web: **Platform Access Points**

| Service | URL | Purpose | Status |
|---------|-----|---------|--------|
| **:material-view-dashboard: Web Dashboard** | [localhost:3000](http://localhost:3000) | Executive & user interface | :material-check-circle:{ .success } |
| **:material-api: ML API Gateway** | [localhost:5002](http://localhost:5002) | REST API endpoints | :material-check-circle:{ .success } |
| **:material-book-open-variant: API Documentation** | [localhost:5004](http://localhost:5004) | Interactive API docs | :material-check-circle:{ .success } |
| **:material-chart-line: Monitoring** | [localhost:3001](http://localhost:3001) | Grafana dashboards | :material-check-circle:{ .success } |

---

## :material-test-tube: **Platform Validation**

### :material-api: **API Health Check**

```bash
# Test ML prediction endpoint
curl -X GET "http://localhost:5002/precio_actual?model_year=2020&age=4&fuel_type=Gasoline&transmission=Automatic&clean_title=1" \
  -H "Accept: application/json" | jq '.'

# Expected response
{
  "precio_actual_estimado": 25000000,
  "modelo_usado": "XGBoost",
  "confianza": "Alta",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

### :material-web: **Web Interface Test**

![Frontend Backend Integration](../assets/images/3.jpg)
*Live Demo: Frontend and Backend Working Together*

1. **Navigate** to [localhost:3000](http://localhost:3000)
2. **Fill** the vehicle prediction form:
   - Model Year: `2020`
   - Age: `4 years`
   - Fuel Type: `Gasoline`
   - Transmission: `Automatic`
   - Clean Title: `Yes`
3. **Click** "Get AI Prediction"
4. **Verify** real-time price estimation appears

### :material-chart-line: **Performance Monitoring**

```bash
# Check system metrics
curl http://localhost:5002/metrics

# View container health
docker stats --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}"

# Monitor API response times
curl -w "@curl-format.txt" -s -o /dev/null http://localhost:5002/health
```

---

## :material-cog: **Advanced Configuration**

### :material-shield-check: **Security Hardening**

```bash
# Enable SSL/TLS (Production)
export SSL_CERT_PATH="/path/to/cert.pem"
export SSL_KEY_PATH="/path/to/key.pem"

# Configure OAuth 2.0
export OAUTH_CLIENT_ID="your-client-id"
export OAUTH_CLIENT_SECRET="your-client-secret"

# Set API rate limits
export API_RATE_LIMIT="1000/hour"
export API_BURST_LIMIT="100/minute"
```

### :material-database: **Database Configuration**

```bash
# PostgreSQL (Production)
export DATABASE_URL="postgresql://user:pass@host:5432/automl_db"

# Redis Cache
export REDIS_URL="redis://host:6379/0"

# MongoDB (Analytics)
export MONGODB_URL="mongodb://host:27017/analytics"
```

### :material-chart-box: **Monitoring Setup**

```bash
# Prometheus metrics
export PROMETHEUS_ENABLED=true
export METRICS_PORT=9090

# Grafana dashboards
export GRAFANA_ADMIN_PASSWORD="secure-password"

# Log aggregation
export LOG_LEVEL="INFO"
export LOG_FORMAT="json"
```

---

## :material-alert-circle: **Troubleshooting**

### :material-port: **Port Conflicts**

```bash
# Check port usage
lsof -i :3000 :5002 :5004

# Kill conflicting processes
sudo kill -9 $(lsof -t -i:3000)
```

### :material-memory: **Resource Issues**

```bash
# Check system resources
docker system df
docker system prune -f

# Monitor container resources
docker stats --no-stream
```

### :material-network: **Network Connectivity**

```bash
# Test internal networking
docker network ls
docker network inspect automl-platform_default

# Verify DNS resolution
nslookup backend
nslookup frontend
```

---

## :material-speedometer: **Performance Optimization**

!!! tip "Production Tuning"
    
    **CPU Optimization**
    ```bash
    # Set worker processes
    export GUNICORN_WORKERS=4
    export WORKER_CONNECTIONS=1000
    ```
    
    **Memory Tuning**
    ```bash
    # Configure memory limits
    export MAX_MEMORY="2G"
    export CACHE_SIZE="512M"
    ```
    
    **Database Optimization**
    ```bash
    # Connection pooling
    export DB_POOL_SIZE=20
    export DB_MAX_OVERFLOW=10
    ```

---

## :material-arrow-right: **Next Steps**

<div class="grid cards" markdown>

-   [:material-chart-timeline-variant: **System Architecture**](../architecture/overview.md)
    
    Explore the cloud-native microservices architecture

-   [:material-api: **API Integration**](../api/endpoints.md)
    
    Integrate with REST APIs and SDKs

-   [:material-cog-outline: **Development Setup**](../development/setup.md)
    
    Configure development environment

-   [:material-cloud-upload-outline: **Production Deployment**](../deployment/production.md)
    
    Deploy to production environments

</div>

---

!!! success "Platform Ready!"
    Your **AutoML Intelligence Platform** is now running with enterprise-grade configuration. Access the dashboard at [localhost:3000](http://localhost:3000) to start making AI-powered predictions.