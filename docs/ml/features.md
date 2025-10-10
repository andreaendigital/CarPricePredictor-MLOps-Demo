# Feature Engineering

Detailed analysis of features used in the car price prediction model.

## 📊 Feature Overview

The model uses 5 core features to predict vehicle prices:

| Feature | Type | Importance | Description |
|---------|------|------------|-------------|
| `model_year` | Numerical | High | Vehicle manufacturing year |
| `age` | Numerical | High | Current age in years |
| `fuel_type` | Categorical | Medium | Engine fuel type |
| `transmission` | Categorical | Low | Transmission system |
| `clean_title` | Binary | Medium | Title status indicator |

## 🔢 Numerical Features

### Model Year
**Range**: 1990-2030  
**Impact**: Newer vehicles generally have higher values

```python
# Feature processing
def process_model_year(year):
    # Validate range
    if not (1990 <= year <= 2030):
        raise ValueError("Invalid model year")
    
    # Direct numerical input (no scaling needed)
    return year
```

**Price Impact**:
- **2020-2024**: Premium pricing (+20-30%)
- **2015-2019**: Standard market value
- **2010-2014**: Moderate depreciation (-15-25%)
- **< 2010**: Significant depreciation (-40%+)

### Vehicle Age
**Range**: 0-30 years  
**Impact**: Primary depreciation factor

```python
def calculate_age(model_year, current_year=2024):
    age = current_year - model_year
    return max(0, min(age, 30))  # Cap at 30 years
```

**Depreciation Curve**:
```mermaid
graph LR
    A[0-2 years: -10%] --> B[3-5 years: -25%]
    B --> C[6-10 years: -45%]
    C --> D[11-15 years: -65%]
    D --> E[15+ years: -80%]
```

## 🏷️ Categorical Features

### Fuel Type
**Categories**: Gasoline, Diesel, Electric, Hybrid

```python
fuel_type_encoding = {
    'Gasoline': 0,  # Most common, baseline
    'Diesel': 1,    # Lower resale value
    'Electric': 2,  # Premium pricing
    'Hybrid': 3     # Moderate premium
}

fuel_price_multipliers = {
    'Gasoline': 1.0,   # Baseline
    'Diesel': 0.9,     # -10% discount
    'Electric': 1.3,   # +30% premium
    'Hybrid': 1.2      # +20% premium
}
```

**Market Trends**:
- **Electric**: Growing premium due to demand
- **Hybrid**: Stable premium for efficiency
- **Gasoline**: Market standard
- **Diesel**: Declining popularity

### Transmission Type
**Categories**: Manual, Automatic

```python
transmission_encoding = {
    'Manual': 0,
    'Automatic': 1
}

transmission_multipliers = {
    'Manual': 1.0,      # Baseline
    'Automatic': 1.1    # +10% premium
}
```

**Market Preference**:
- **Automatic**: Higher demand, premium pricing
- **Manual**: Lower cost, niche market

## ✅ Binary Features

### Clean Title
**Values**: 0 (No), 1 (Yes)  
**Impact**: Significant price factor

```python
def process_clean_title(has_clean_title):
    # Clean title: 1, Salvage/Rebuilt: 0
    title_multiplier = 1.0 if has_clean_title else 0.85
    return has_clean_title, title_multiplier
```

**Price Impact**:
- **Clean Title (1)**: Full market value
- **Salvage/Rebuilt (0)**: -15% discount

## 🔄 Feature Preprocessing

### Complete Pipeline
```python
def preprocess_features(model_year, age, fuel_type, transmission, clean_title):
    # Validate inputs
    validate_inputs(model_year, age, fuel_type, transmission, clean_title)
    
    # Encode categorical features
    fuel_encoded = fuel_type_encoding.get(fuel_type, 0)
    trans_encoded = transmission_encoding.get(transmission, 0)
    
    # Create feature vector
    features = np.array([[
        model_year,      # Numerical
        age,             # Numerical  
        fuel_encoded,    # Categorical -> Numerical
        trans_encoded,   # Categorical -> Numerical
        clean_title      # Binary
    ]])
    
    return features

def validate_inputs(model_year, age, fuel_type, transmission, clean_title):
    # Model year validation
    if not (1990 <= model_year <= 2030):
        raise ValueError("Model year must be between 1990-2030")
    
    # Age validation
    if not (0 <= age <= 30):
        raise ValueError("Age must be between 0-30 years")
    
    # Fuel type validation
    valid_fuels = ['Gasoline', 'Diesel', 'Electric', 'Hybrid']
    if fuel_type not in valid_fuels:
        raise ValueError(f"Fuel type must be one of: {valid_fuels}")
    
    # Transmission validation
    valid_transmissions = ['Manual', 'Automatic']
    if transmission not in valid_transmissions:
        raise ValueError(f"Transmission must be one of: {valid_transmissions}")
    
    # Clean title validation
    if clean_title not in [0, 1]:
        raise ValueError("Clean title must be 0 or 1")
```

## 📈 Feature Importance

### XGBoost Feature Importance
Based on model training:

```python
feature_importance = {
    'age': 0.35,           # 35% - Primary depreciation factor
    'model_year': 0.30,    # 30% - Technology and features
    'fuel_type': 0.20,     # 20% - Market demand trends
    'clean_title': 0.10,   # 10% - Condition indicator
    'transmission': 0.05   # 5% - Minor preference factor
}
```

### Importance Visualization
```mermaid
pie title Feature Importance
    "Age (35%)" : 35
    "Model Year (30%)" : 30
    "Fuel Type (20%)" : 20
    "Clean Title (10%)" : 10
    "Transmission (5%)" : 5
```

## 🔍 Feature Analysis

### Correlation Matrix
```python
# Feature correlations
correlations = {
    ('model_year', 'age'): -0.95,      # Strong negative correlation
    ('fuel_type', 'model_year'): 0.25, # Newer cars more likely electric
    ('transmission', 'age'): -0.15,    # Older cars more likely manual
    ('clean_title', 'age'): -0.10     # Older cars more likely damaged
}
```

### Feature Interactions
```python
def calculate_interaction_effects(features):
    model_year, age, fuel_type, transmission, clean_title = features[0]
    
    # Age-fuel interaction (electric cars depreciate differently)
    if fuel_type == 2:  # Electric
        age_penalty = age * 0.12  # Slower depreciation
    else:
        age_penalty = age * 0.15  # Standard depreciation
    
    # Model year-transmission interaction
    if model_year >= 2015 and transmission == 0:  # Recent manual
        manual_penalty = 0.05  # Less desirable
    else:
        manual_penalty = 0.0
    
    return age_penalty, manual_penalty
```

## 🚀 Future Feature Engineering

### Planned Enhancements

#### Additional Features
- **Mileage**: Odometer reading impact
- **Brand**: Manufacturer reputation
- **Model**: Specific vehicle model
- **Location**: Geographic price variations
- **Condition**: Physical condition rating

#### Advanced Engineering
- **Polynomial Features**: Age² for non-linear depreciation
- **Interaction Terms**: Brand × fuel_type combinations
- **Time Series**: Seasonal price variations
- **Market Indicators**: Economic factors

#### Feature Selection
```python
# Planned feature selection pipeline
from sklearn.feature_selection import SelectKBest, f_regression

def select_best_features(X, y, k=10):
    selector = SelectKBest(score_func=f_regression, k=k)
    X_selected = selector.fit_transform(X, y)
    
    # Get selected feature names
    selected_features = selector.get_support(indices=True)
    return X_selected, selected_features
```

## 📊 Feature Quality Metrics

### Data Quality Checks
```python
def validate_feature_quality(data):
    quality_metrics = {}
    
    # Missing value rate
    quality_metrics['missing_rate'] = data.isnull().sum() / len(data)
    
    # Outlier detection (IQR method)
    Q1 = data.quantile(0.25)
    Q3 = data.quantile(0.75)
    IQR = Q3 - Q1
    outliers = ((data < (Q1 - 1.5 * IQR)) | (data > (Q3 + 1.5 * IQR))).sum()
    quality_metrics['outlier_rate'] = outliers / len(data)
    
    # Unique value ratio
    quality_metrics['unique_ratio'] = data.nunique() / len(data)
    
    return quality_metrics
```

### Feature Stability
```python
def monitor_feature_drift(current_data, reference_data):
    # Statistical tests for feature drift
    from scipy.stats import ks_2samp
    
    drift_scores = {}
    for feature in current_data.columns:
        statistic, p_value = ks_2samp(
            reference_data[feature], 
            current_data[feature]
        )
        drift_scores[feature] = {
            'statistic': statistic,
            'p_value': p_value,
            'drift_detected': p_value < 0.05
        }
    
    return drift_scores
```