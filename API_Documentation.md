# Laptop RUL Prediction API Documentation

## Overview

The Laptop RUL Prediction API provides endpoints for predicting the Remaining Useful Life (RUL) of laptops using sensor data collected from ESP32 devices. The API is built with FastAPI and provides comprehensive machine learning capabilities.

## Base URL

```
http://localhost:8000
```

## Authentication

Currently, no authentication is required for API access.

## Endpoints

### 1. Health Check

**GET** `/`

Check if the API is running and healthy.

**Response:**
```json
{
  "message": "Laptop RUL Prediction API is running",
  "status": "healthy"
}
```

### 2. Predict RUL

**POST** `/predict`

Upload a CSV file containing sensor data and get RUL predictions.

**Request:**
- **Content-Type:** `multipart/form-data`
- **Body:** CSV file with sensor data

**Required CSV Columns:**
- `Type` - Equipment type (L, M, H)
- `Air temperature [K]` - Ambient temperature in Kelvin
- `Process temperature [K]` - Operating temperature in Kelvin
- `Rotational speed [rpm]` - Fan/motor speed in RPM
- `Torque [Nm]` - Applied torque in Newton-meters
- `Tool wear [min]` - Cumulative wear time in minutes

**Example Request:**
```bash
curl -X POST "http://localhost:8000/predict" \
     -H "accept: application/json" \
     -H "Content-Type: multipart/form-data" \
     -F "file=@sensor_data.csv"
```

**Response:**
```json
{
  "success": true,
  "prediction": {
    "remaining_useful_life": {
      "hours": 42.5,
      "days": 1.8
    },
    "health_status": {
      "status": "Warning",
      "color": "yellow",
      "icon": "🟡"
    },
    "confidence_score": 87.3,
    "model_accuracy": 94.2
  },
  "insights": {
    "temperature": {
      "air_temp_avg": 298.5,
      "process_temp_avg": 309.2,
      "temp_diff_avg": 10.7,
      "air_temp_trend": "increasing",
      "process_temp_trend": "increasing"
    },
    "rpm": {
      "avg_rpm": 1650,
      "max_rpm": 2100,
      "min_rpm": 1200,
      "rpm_trend": "stable",
      "rpm_stability": 85.2
    },
    "wear": {
      "current_wear": 45.5,
      "wear_rate": 1.2,
      "wear_trend": "increasing"
    },
    "health_indicators": {
      "temperature_health": 78.5,
      "rpm_stability": 85.2,
      "wear_health": 62.1,
      "overall_health": 75.3
    },
    "time_series": {
      "timestamps": [0, 1, 2, 3, 4],
      "air_temperature": [298.1, 298.2, 298.5, 298.8, 299.1],
      "process_temperature": [308.6, 308.7, 309.0, 309.3, 309.6],
      "rpm": [1551, 1408, 1498, 1433, 1408],
      "torque": [42.8, 46.3, 49.4, 39.5, 40.0],
      "wear": [0, 3, 5, 7, 9]
    }
  },
  "data_summary": {
    "total_records": 25,
    "avg_temperature": 299.2,
    "avg_rpm": 1580,
    "avg_wear": 28.5
  }
}
```

### 3. Train Model

**POST** `/train`

Retrain the machine learning model with new data.

**Request:**
- **Content-Type:** `multipart/form-data`
- **Body:** CSV file with training data (same format as predict)

**Example Request:**
```bash
curl -X POST "http://localhost:8000/train" \
     -H "accept: application/json" \
     -H "Content-Type: multipart/form-data" \
     -F "file=@training_data.csv"
```

**Response:**
```json
{
  "success": true,
  "message": "Model retrained successfully",
  "training_metrics": {
    "r2_score": 0.892,
    "mae": 3.45,
    "rmse": 5.12,
    "training_samples": 80
  }
}
```

### 4. Model Information

**GET** `/model/info`

Get information about the current machine learning model.

**Example Request:**
```bash
curl -X GET "http://localhost:8000/model/info" \
     -H "accept: application/json"
```

**Response:**
```json
{
  "success": true,
  "model_info": {
    "status": "trained",
    "metrics": {
      "r2_score": 0.892,
      "mae": 3.45,
      "rmse": 5.12,
      "training_samples": 80
    },
    "feature_count": 12,
    "model_type": "Random Forest + XGBoost Ensemble"
  }
}
```

## Error Responses

### 400 Bad Request
```json
{
  "detail": "Missing required columns: ['Air temperature [K]', 'Process temperature [K]']"
}
```

### 500 Internal Server Error
```json
{
  "detail": "Prediction error: Model not trained"
}
```

## Data Format Specifications

### CSV File Requirements

1. **File Format:** CSV (Comma Separated Values)
2. **Encoding:** UTF-8
3. **Header:** First row must contain column names
4. **Separator:** Comma (,)

### Column Specifications

| Column | Type | Unit | Range | Description |
|--------|------|------|-------|-------------|
| Type | String | - | L, M, H | Equipment performance type |
| Air temperature [K] | Float | Kelvin | 290-320 | Ambient temperature |
| Process temperature [K] | Float | Kelvin | 300-330 | Operating temperature |
| Rotational speed [rpm] | Integer | RPM | 500-3000 | Fan/motor speed |
| Torque [Nm] | Float | Newton-meters | 20-80 | Applied torque |
| Tool wear [min] | Float | Minutes | 0-120 | Cumulative wear time |

### Example CSV Format

```csv
Type,Air temperature [K],Process temperature [K],Rotational speed [rpm],Torque [Nm],Tool wear [min]
L,298.1,308.6,1551,42.8,0
M,298.2,308.7,1408,46.3,3
H,299.5,310.1,1750,48.8,18
```

## Health Status Definitions

| Status | Icon | Color | RUL Range | Description |
|--------|------|-------|-----------|-------------|
| Healthy | 🟢 | Green | > 60 hours | Normal operation |
| Warning | 🟡 | Yellow | 30-60 hours | Monitor closely |
| Critical | 🔴 | Red | < 30 hours | Immediate attention required |

## Rate Limits

Currently, no rate limits are enforced. However, for production use, consider implementing appropriate rate limiting.

## CORS Configuration

The API allows cross-origin requests from:
- `http://localhost:3000`
- `http://127.0.0.1:3000`

## Interactive API Documentation

FastAPI automatically generates interactive API documentation:

- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

## SDK Examples

### Python SDK Example

```python
import requests
import pandas as pd

# Upload CSV for prediction
def predict_rul(csv_file_path):
    url = "http://localhost:8000/predict"
    
    with open(csv_file_path, 'rb') as f:
        files = {'file': f}
        response = requests.post(url, files=files)
    
    if response.status_code == 200:
        return response.json()
    else:
        raise Exception(f"API Error: {response.text}")

# Example usage
result = predict_rul("sensor_data.csv")
print(f"RUL: {result['prediction']['remaining_useful_life']['hours']} hours")
```

### JavaScript SDK Example

```javascript
// Upload CSV for prediction
async function predictRUL(file) {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        body: formData
    });
    
    if (response.ok) {
        return await response.json();
    } else {
        throw new Error(`API Error: ${await response.text()}`);
    }
}

// Example usage
const fileInput = document.getElementById('csvFile');
const file = fileInput.files[0];

predictRUL(file)
    .then(result => {
        console.log(`RUL: ${result.prediction.remaining_useful_life.hours} hours`);
    })
    .catch(error => {
        console.error('Error:', error);
    });
```

### cURL Examples

```bash
# Health check
curl -X GET "http://localhost:8000/"

# Predict RUL
curl -X POST "http://localhost:8000/predict" \
     -H "Content-Type: multipart/form-data" \
     -F "file=@sensor_data.csv"

# Get model info
curl -X GET "http://localhost:8000/model/info"

# Train model
curl -X POST "http://localhost:8000/train" \
     -H "Content-Type: multipart/form-data" \
     -F "file=@training_data.csv"
```

## Troubleshooting

### Common Issues

1. **"Missing required columns" error**
   - Ensure your CSV has all required columns with exact names
   - Check for typos in column headers

2. **"Model not trained" error**
   - The model needs initial training data
   - Upload training data via `/train` endpoint first

3. **"Invalid CSV format" error**
   - Ensure file is properly formatted CSV
   - Check for encoding issues (use UTF-8)

4. **Connection refused**
   - Ensure the backend server is running on port 8000
   - Check firewall settings

### Support

For additional support or bug reports, please refer to the project documentation or create an issue in the project repository.