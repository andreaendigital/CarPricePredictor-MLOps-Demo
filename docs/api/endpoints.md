---
title: REST API Reference
description: Comprehensive API documentation for the AutoML Intelligence Platform with interactive examples and SDKs
tags:
  - API
  - REST
  - Enterprise
---

# :material-api: REST API Reference

!!! info "Enterprise API Gateway"
    Production-ready REST APIs with **99.99% uptime SLA**, comprehensive rate limiting, and enterprise security standards.

## :material-server-network: **API Gateway Overview**

| Environment | Base URL | Rate Limit | Authentication |
|-------------|----------|------------|----------------|
| **Development** | `http://localhost:5002` | 1000/hour | API Key |
| **Staging** | `https://api-staging.automl-platform.com` | 5000/hour | OAuth 2.0 |
| **Production** | `https://api.automl-platform.com` | 10000/hour | OAuth 2.0 + mTLS |

---

## :material-brain: **AI Prediction Endpoints**

### Current Market Valuation

**`GET /v1/predictions/current`**

Real-time vehicle valuation using advanced XGBoost ML models with 94.2% accuracy.

#### Request Parameters

| Parameter | Type | Required | Validation | Description |
|-----------|------|----------|------------|-------------|
| `model_year` | `integer` | :material-check:{ .success } | 1990-2024 | Vehicle model year |
| `age` | `integer` | :material-check:{ .success } | 0-50 | Vehicle age in years |
| `fuel_type` | `string` | :material-check:{ .success } | Enum | `Gasoline`, `Diesel`, `Electric`, `Hybrid` |
| `transmission` | `string` | :material-check:{ .success } | Enum | `Automatic`, `Manual` |
| `clean_title` | `boolean` | :material-check:{ .success } | 0 or 1 | Clean title status |

#### Example Request

=== "cURL"

    ```bash
    curl -X GET "https://api.automl-platform.com/v1/predictions/current" \
      -H "Authorization: Bearer YOUR_API_TOKEN" \
      -H "Content-Type: application/json" \
      -G \
      -d "model_year=2020" \
      -d "age=4" \
      -d "fuel_type=Gasoline" \
      -d "transmission=Automatic" \
      -d "clean_title=1"
    ```

=== "Python SDK"

    ```python
    from automl_platform import AutoMLClient
    
    client = AutoMLClient(api_key="YOUR_API_TOKEN")
    
    prediction = client.predictions.get_current_value(
        model_year=2020,
        age=4,
        fuel_type="Gasoline",
        transmission="Automatic",
        clean_title=True
    )
    
    print(f"Estimated Value: ${prediction.value:,.2f}")
    ```

=== "JavaScript SDK"

    ```javascript
    import { AutoMLPlatform } from '@automl-platform/sdk';
    
    const client = new AutoMLPlatform({
      apiKey: 'YOUR_API_TOKEN',
      environment: 'production'
    });
    
    const prediction = await client.predictions.getCurrentValue({
      modelYear: 2020,
      age: 4,
      fuelType: 'Gasoline',
      transmission: 'Automatic',
      cleanTitle: true
    });
    
    console.log(`Estimated Value: $${prediction.value.toLocaleString()}`);
    ```

#### Response Schema

```json
{
  "success": true,
  "data": {
    "estimated_value": 25000000,
    "confidence_score": 0.942,
    "model_version": "xgboost-v2.1.3",
    "prediction_id": "pred_1704110400_abc123",
    "market_segment": "mid-luxury",
    "depreciation_rate": 0.12,
    "comparable_vehicles": 1247
  },
  "metadata": {
    "request_id": "req_1704110400_xyz789",
    "timestamp": "2024-01-01T12:00:00Z",
    "processing_time_ms": 45,
    "model_features_used": 5,
    "data_sources": ["market_data", "oem_specs", "economic_indicators"]
  }
}
```

---

### Future Value Forecasting

**`GET /v1/predictions/future`**

AI-powered depreciation modeling with economic factor integration for investment decisions.

#### Additional Parameters

| Parameter | Type | Required | Validation | Description |
|-----------|------|----------|------------|-------------|
| `forecast_months` | `integer` | :material-check:{ .success } | 1-60 | Months into future |
| `economic_scenario` | `string` | :material-close:{ .error } | Enum | `optimistic`, `baseline`, `pessimistic` |
| `market_conditions` | `string` | :material-close:{ .error } | Enum | `bull`, `bear`, `stable` |

#### Example Request

```bash
curl -X GET "https://api.automl-platform.com/v1/predictions/future" \
  -H "Authorization: Bearer YOUR_API_TOKEN" \
  -G \
  -d "model_year=2020" \
  -d "age=4" \
  -d "fuel_type=Electric" \
  -d "transmission=Automatic" \
  -d "clean_title=1" \
  -d "forecast_months=12" \
  -d "economic_scenario=baseline"
```

#### Response Schema

```json
{
  "success": true,
  "data": {
    "current_value": 25000000,
    "future_value": 22500000,
    "depreciation_amount": 2500000,
    "depreciation_percentage": 10.0,
    "monthly_depreciation_rate": 0.87,
    "forecast_confidence": 0.89,
    "economic_factors": {
      "inflation_impact": -0.02,
      "market_demand_trend": 0.05,
      "fuel_price_impact": 0.01
    },
    "value_range": {
      "optimistic": 24000000,
      "pessimistic": 21000000
    }
  }
}
```

---

### Batch Predictions

**`POST /v1/predictions/batch`**

Process multiple vehicle valuations in a single request for enterprise workflows.

#### Request Body

```json
{
  "vehicles": [
    {
      "id": "vehicle_001",
      "model_year": 2020,
      "age": 4,
      "fuel_type": "Gasoline",
      "transmission": "Automatic",
      "clean_title": true
    },
    {
      "id": "vehicle_002", 
      "model_year": 2018,
      "age": 6,
      "fuel_type": "Electric",
      "transmission": "Automatic",
      "clean_title": true
    }
  ],
  "options": {
    "include_confidence": true,
    "include_comparables": false,
    "async_processing": false
  }
}
```

#### Response Schema

```json
{
  "success": true,
  "data": {
    "batch_id": "batch_1704110400_def456",
    "processed_count": 2,
    "failed_count": 0,
    "predictions": [
      {
        "vehicle_id": "vehicle_001",
        "estimated_value": 25000000,
        "confidence_score": 0.942
      },
      {
        "vehicle_id": "vehicle_002",
        "estimated_value": 28500000,
        "confidence_score": 0.938
      }
    ]
  }
}
```

---

## :material-store: **Marketplace Endpoints**

### Vehicle Listing

**`POST /v1/marketplace/listings`**

Publish vehicles with AI-powered price recommendations and market positioning.

#### Request Body

```json
{
  "vehicle": {
    "model_year": 2020,
    "age": 4,
    "fuel_type": "Gasoline",
    "transmission": "Automatic",
    "clean_title": true,
    "asking_price": 25000000
  },
  "listing_details": {
    "title": "2020 Premium Sedan - Excellent Condition",
    "description": "Well-maintained vehicle with full service history",
    "images": ["image1.jpg", "image2.jpg"],
    "contact_info": {
      "seller_type": "dealer",
      "phone": "+1-555-0123",
      "email": "sales@dealer.com"
    }
  }
}
```

#### Response Schema

```json
{
  "success": true,
  "data": {
    "listing_id": "listing_1704110400_ghi789",
    "ai_price_recommendation": 24800000,
    "price_analysis": {
      "asking_vs_market": 0.8,
      "recommendation": "Price is 0.8% above market value",
      "suggested_price_range": {
        "min": 24000000,
        "max": 25500000
      }
    },
    "market_positioning": "competitive",
    "estimated_days_to_sell": 14,
    "listing_url": "https://marketplace.automl-platform.com/listings/listing_1704110400_ghi789"
  }
}
```

---

## :material-chart-line: **Analytics Endpoints**

### Market Trends

**`GET /v1/analytics/market-trends`**

Real-time market intelligence and trend analysis for strategic decision making.

#### Query Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `segment` | `string` | Vehicle segment filter |
| `region` | `string` | Geographic region |
| `timeframe` | `string` | `7d`, `30d`, `90d`, `1y` |
| `fuel_type` | `string` | Fuel type filter |

#### Response Schema

```json
{
  "success": true,
  "data": {
    "market_overview": {
      "total_listings": 125847,
      "average_price": 22500000,
      "price_trend_7d": 2.3,
      "inventory_turnover": 18.5
    },
    "segment_analysis": [
      {
        "segment": "luxury",
        "average_price": 45000000,
        "price_change_30d": 1.8,
        "demand_score": 8.2
      }
    ],
    "fuel_type_trends": {
      "electric": {
        "growth_rate": 15.2,
        "market_share": 12.8
      },
      "hybrid": {
        "growth_rate": 8.7,
        "market_share": 18.3
      }
    }
  }
}
```

---

## :material-shield-check: **Authentication & Security**

### API Key Authentication

```bash
# Include API key in header
curl -H "Authorization: Bearer YOUR_API_TOKEN" \
     -H "X-API-Version: v1" \
     https://api.automl-platform.com/v1/predictions/current
```

### OAuth 2.0 Flow

```bash
# Get access token
curl -X POST https://auth.automl-platform.com/oauth/token \
  -H "Content-Type: application/json" \
  -d '{
    "grant_type": "client_credentials",
    "client_id": "YOUR_CLIENT_ID",
    "client_secret": "YOUR_CLIENT_SECRET",
    "scope": "predictions:read marketplace:write"
  }'
```

### Rate Limiting

| Plan | Requests/Hour | Burst Limit | Concurrent |
|------|---------------|-------------|------------|
| **Developer** | 1,000 | 100/min | 10 |
| **Professional** | 10,000 | 500/min | 50 |
| **Enterprise** | 100,000 | 2000/min | 200 |

---

## :material-code-json: **Response Codes & Error Handling**

### HTTP Status Codes

| Code | Status | Description |
|------|--------|-------------|
| `200` | OK | Request successful |
| `201` | Created | Resource created successfully |
| `400` | Bad Request | Invalid request parameters |
| `401` | Unauthorized | Invalid or missing authentication |
| `403` | Forbidden | Insufficient permissions |
| `429` | Too Many Requests | Rate limit exceeded |
| `500` | Internal Server Error | Server processing error |
| `503` | Service Unavailable | Temporary service outage |

### Error Response Format

```json
{
  "success": false,
  "error": {
    "code": "INVALID_PARAMETERS",
    "message": "The model_year parameter must be between 1990 and 2024",
    "details": {
      "field": "model_year",
      "provided_value": 1985,
      "valid_range": "1990-2024"
    },
    "request_id": "req_1704110400_error123",
    "timestamp": "2024-01-01T12:00:00Z",
    "documentation_url": "https://docs.automl-platform.com/errors/INVALID_PARAMETERS"
  }
}
```

---

## :material-sdk: **SDKs & Integration**

### Official SDKs

<div class="grid cards" markdown>

-   :material-language-python: **Python SDK**

    ```bash
    pip install automl-platform-sdk
    ```
    
    [GitHub Repository](https://github.com/automl-platform/python-sdk)

-   :material-language-javascript: **JavaScript/Node.js SDK**

    ```bash
    npm install @automl-platform/sdk
    ```
    
    [NPM Package](https://www.npmjs.com/package/@automl-platform/sdk)

-   :material-language-java: **Java SDK**

    ```xml
    <dependency>
      <groupId>com.automl-platform</groupId>
      <artifactId>automl-platform-sdk</artifactId>
      <version>1.0.0</version>
    </dependency>
    ```

-   :material-language-go: **Go SDK**

    ```bash
    go get github.com/automl-platform/go-sdk
    ```

</div>

### Webhook Integration

```json
{
  "webhook_url": "https://your-app.com/webhooks/automl",
  "events": ["prediction.completed", "listing.created"],
  "secret": "webhook_secret_key"
}
```

---

## :material-test-tube: **Interactive API Testing**

!!! tip "Live API Documentation"
    
    **Swagger UI**: [https://api.automl-platform.com/docs](https://api.automl-platform.com/docs)
    
    **Postman Collection**: [Download Collection](https://api.automl-platform.com/postman)
    
    **OpenAPI Spec**: [Download YAML](https://api.automl-platform.com/openapi.yaml)