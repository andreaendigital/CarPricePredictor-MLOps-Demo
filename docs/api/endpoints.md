# API Endpoints

Complete reference for all available API endpoints in the Car Price Prediction Platform.

## Base URLs

| Environment | Base URL | Description |
|-------------|----------|-------------|
| **Local Development** | `http://localhost:5002` | Backend API |
| **Documentation** | `http://localhost:5004` | Interactive docs |

## Authentication

Currently, the API does not require authentication. All endpoints are publicly accessible for development purposes.

!!! warning "Production Note"
    In production environments, implement proper authentication and rate limiting.

## Price Prediction Endpoints

### Get Current Price

Retrieve the current market value estimation for a vehicle.

**Endpoint:** `GET /precio_actual`

**Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `model_year` | integer | Yes | Vehicle model year | `2020` |
| `age` | integer | Yes | Vehicle age in years | `4` |
| `fuel_type` | string | Yes | Fuel type | `Gasoline` |
| `transmission` | string | Yes | Transmission type | `Automatic` |
| `clean_title` | integer | Yes | Clean title (1=Yes, 0=No) | `1` |

**Example Request:**

```bash
curl "http://localhost:5002/precio_actual?model_year=2020&age=4&fuel_type=Gasoline&transmission=Automatic&clean_title=1"
```

**Example Response:**

```json
{
  "precio_actual_estimado": 25000,
  "detalles_vehiculo": {
    "model_year": 2020,
    "age": 4,
    "fuel_type": "Gasoline",
    "transmission": "Automatic",
    "clean_title": 1
  },
  "timestamp": "2024-01-01T12:00:00Z",
  "modelo_utilizado": "xgboost_v1.0"
}
```

### Get Future Price Prediction

Predict future vehicle value based on depreciation modeling.

**Endpoint:** `GET /prediccion_futura`

**Parameters:**

All parameters from `/precio_actual` plus:

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `meses` | integer | Yes | Months into the future | `12` |

**Example Request:**

```bash
curl "http://localhost:5002/prediccion_futura?model_year=2020&age=4&fuel_type=Gasoline&transmission=Automatic&clean_title=1&meses=12"
```

**Example Response:**

```json
{
  "precio_futuro_estimado": 22000,
  "precio_actual": 25000,
  "depreciacion_estimada": 3000,
  "meses_proyeccion": 12,
  "detalles_vehiculo": {
    "model_year": 2020,
    "age": 4,
    "fuel_type": "Gasoline",
    "transmission": "Automatic",
    "clean_title": 1
  },
  "timestamp": "2024-01-01T12:00:00Z"
}
```

## Vehicle Management Endpoints

### Publish Vehicle

Add a vehicle to the marketplace with pricing information.

**Endpoint:** `POST /publicar_vehiculo`

**Content-Type:** `application/json`

**Request Body:**

```json
{
  "model_year": 2020,
  "age": 4,
  "fuel_type": "Gasoline",
  "transmission": "Automatic",
  "clean_title": 1,
  "precio": 25000000,
  "descripcion": "Excellent condition vehicle",
  "contacto": "dealer@example.com"
}
```

**Example Request:**

```bash
curl -X POST http://localhost:5002/publicar_vehiculo \
  -H "Content-Type: application/json" \
  -d '{
    "model_year": 2020,
    "age": 4,
    "fuel_type": "Gasoline",
    "transmission": "Automatic",
    "clean_title": 1,
    "precio": 25000000
  }'
```

**Example Response:**

```json
{
  "mensaje": "Vehículo publicado exitosamente",
  "id_publicacion": "vh_001",
  "precio_sugerido": 25000,
  "diferencia_precio": 24975000,
  "timestamp": "2024-01-01T12:00:00Z"
}
```

## Frontend API Endpoints

These endpoints are used by the frontend application:

### Current Value (Frontend)

**Endpoint:** `POST /valoractual`

**Content-Type:** `application/json`

**Request Body:**

```json
{
  "model_year": 2020,
  "age": 4,
  "fuel_type": "Gasoline",
  "transmission": "Automatic",
  "clean_title": "Yes"
}
```

**Response:**

```json
{
  "current_market_value": 14800,
  "car_details": {
    "model_year": 2020,
    "age": 4,
    "fuel_type": "Gasoline",
    "transmission": "Automatic",
    "clean_title": "Yes"
  },
  "timestamp": "2024-01-01T12:00:00Z"
}
```

### Predictions (Frontend)

**Endpoint:** `POST /predictions`

**Content-Type:** `application/json`

**Request Body:**

```json
{
  "model_year": 2020,
  "age": 4,
  "fuel_type": "Gasoline",
  "transmission": "Automatic",
  "clean_title": "Yes"
}
```

**Response:**

```json
{
  "predicted_price": 21000,
  "input_features": {
    "model_year": 2020,
    "age": 4,
    "fuel_type": "Gasoline",
    "transmission": "Automatic",
    "clean_title": "Yes"
  },
  "model": "used_cars_model"
}
```

## Error Handling

### HTTP Status Codes

| Code | Description | Example |
|------|-------------|---------|
| `200` | Success | Request completed successfully |
| `400` | Bad Request | Missing required parameters |
| `404` | Not Found | Endpoint not found |
| `500` | Internal Server Error | Server processing error |

### Error Response Format

```json
{
  "error": "Missing required parameter: model_year",
  "code": 400,
  "timestamp": "2024-01-01T12:00:00Z"
}
```

## Rate Limiting

Currently no rate limiting is implemented. In production:

- **Rate Limit**: 100 requests per minute per IP
- **Burst Limit**: 10 requests per second
- **Headers**: `X-RateLimit-Remaining`, `X-RateLimit-Reset`

## Interactive Documentation

For hands-on API testing, visit:

- **Swagger UI**: [http://localhost:5004/docs/](http://localhost:5004/docs/)
- **ReDoc**: [http://localhost:5004/redoc](http://localhost:5004/redoc)
- **API Menu**: [http://localhost:5004/docs-menu](http://localhost:5004/docs-menu)

!!! tip "API Testing"
    
    Use the interactive documentation to test endpoints directly in your browser with real data.