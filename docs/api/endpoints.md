# API Endpoints

Complete reference for the Car Price Prediction Platform REST API.

## 🌐 Base URL

- **Development**: `http://localhost:5002`
- **Production**: `https://your-production-server.com`

## 🔍 Price Prediction Endpoints

### Current Price Prediction

**GET** `/precio_actual`

Get current market valuation for a vehicle.

#### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `model_year` | integer | ✅ | Vehicle model year (e.g., 2020) |
| `age` | integer | ✅ | Vehicle age in years |
| `fuel_type` | string | ✅ | Fuel type: "Gasoline", "Diesel", "Electric", "Hybrid" |
| `transmission` | string | ✅ | Transmission: "Automatic", "Manual" |
| `clean_title` | integer | ✅ | Clean title: 1 (yes), 0 (no) |

#### Example Request

```bash
curl "http://localhost:5002/precio_actual?model_year=2020&age=4&fuel_type=Gasoline&transmission=Automatic&clean_title=1"
```

#### Example Response

```json
{
  "precio_actual_estimado": 25000000,
  "detalles_vehiculo": {
    "model_year": 2020,
    "age": 4,
    "fuel_type": "Gasoline",
    "transmission": "Automatic",
    "clean_title": 1
  },
  "timestamp": "2024-01-01T12:00:00Z",
  "modelo_usado": "XGBoost"
}
```

### Future Price Prediction

**GET** `/prediccion_futura`

Predict future vehicle value with depreciation modeling.

#### Parameters

Same as current price prediction, plus:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `meses` | integer | ✅ | Number of months in the future (1-60) |

#### Example Request

```bash
curl "http://localhost:5002/prediccion_futura?model_year=2020&age=4&fuel_type=Gasoline&transmission=Automatic&clean_title=1&meses=12"
```

#### Example Response

```json
{
  "precio_futuro_estimado": 22500000,
  "precio_actual_estimado": 25000000,
  "depreciacion_estimada": 2500000,
  "porcentaje_depreciacion": 10.0,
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

### Vehicle Publishing

**POST** `/publicar_vehiculo`

Publish a vehicle to the marketplace with price recommendation.

#### Request Body

```json
{
  "model_year": 2020,
  "age": 4,
  "fuel_type": "Gasoline",
  "transmission": "Automatic",
  "clean_title": 1,
  "precio": 25000000
}
```

#### Example Request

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

#### Example Response

```json
{
  "mensaje": "Vehículo publicado exitosamente",
  "vehiculo_id": "vh_1704110400_abc123",
  "precio_recomendado": 24800000,
  "diferencia_precio": 200000,
  "recomendacion": "El precio está 0.8% por encima del valor estimado",
  "detalles_vehiculo": {
    "model_year": 2020,
    "age": 4,
    "fuel_type": "Gasoline",
    "transmission": "Automatic",
    "clean_title": 1,
    "precio": 25000000
  },
  "timestamp": "2024-01-01T12:00:00Z"
}
```

## 📊 Response Codes

| Code | Status | Description |
|------|--------|-------------|
| 200 | OK | Request successful |
| 400 | Bad Request | Missing or invalid parameters |
| 500 | Internal Server Error | Server processing error |

## 🔧 Error Handling

### Error Response Format

```json
{
  "error": "Error description",
  "codigo": "ERROR_CODE",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

### Common Errors

| Error Code | Description | Solution |
|------------|-------------|----------|
| `PARAMETROS_FALTANTES` | Missing required parameters | Check all required fields |
| `VALOR_INVALIDO` | Invalid parameter value | Verify parameter formats |
| `MODELO_NO_DISPONIBLE` | ML model unavailable | Using fallback calculations |

## 🧪 Testing the API

### Health Check

```bash
curl http://localhost:5002/
```

### Parameter Validation

```bash
# Missing parameters (400 error)
curl "http://localhost:5002/precio_actual"

# Invalid fuel type (400 error)
curl "http://localhost:5002/precio_actual?model_year=2020&age=4&fuel_type=InvalidType&transmission=Automatic&clean_title=1"
```

## 📚 Interactive Documentation

Access interactive API documentation:

- **Swagger UI**: [http://localhost:5004/docs/](http://localhost:5004/docs/)
- **ReDoc**: [http://localhost:5004/redoc](http://localhost:5004/redoc)
- **Documentation Menu**: [http://localhost:5004/docs-menu](http://localhost:5004/docs-menu)

## 🔒 CORS Configuration

The API supports cross-origin requests from:
- `http://localhost:3000` (Frontend)
- Development environments

## 📈 Rate Limiting

Currently no rate limiting is implemented. For production deployment, consider:
- Request rate limiting per IP
- API key authentication
- Usage quotas per user