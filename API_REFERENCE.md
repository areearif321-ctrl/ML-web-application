# API Reference - ML Classification Web Application

## Base URL
```
http://localhost:5000
```

## Endpoints

---

## 1. Main Page
**Endpoint:** `GET /`

**Description:** Renders the main web interface

**Response:**
- HTML page with interactive UI

**Example:**
```bash
curl http://localhost:5000/
```

---

## 2. File Upload
**Endpoint:** `POST /api/upload`

**Description:** Upload and analyze a dataset

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Parameter: `file` (Required) - CSV or Excel file

**Response:**
```json
{
  "success": true,
  "message": "File uploaded successfully",
  "data": {
    "rows": 150,
    "columns": 5,
    "column_names": ["sepal_length", "sepal_width", "petal_length", "petal_width", "species"],
    "categorical_features": ["species"],
    "numerical_features": ["sepal_length", "sepal_width", "petal_length", "petal_width"],
    "missing_values": {
      "sepal_length": 0,
      "sepal_width": 0
    },
    "visualizations": [
      {
        "title": "Distribution of species",
        "image": "data:image/png;base64,..."
      }
    ]
  },
  "filename": "20240101_120000_data.csv"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Invalid file type. Please upload CSV or Excel file"
}
```

**Example:**
```bash
curl -X POST -F "file=@sample_iris_dataset.csv" http://localhost:5000/api/upload
```

---

## 3. Available Models
**Endpoint:** `GET /api/models`

**Description:** Get list of available classification models

**Response:**
```json
{
  "success": true,
  "models": {
    "KNN": {
      "name": "K-Nearest Neighbors (KNN)",
      "description": "Classifies based on closest neighbors in feature space",
      "instruction": "<h4>How KNN Works:...</h4>",
      "hyperparameters": {"n_neighbors": 5},
      "complexity": "Low Training, High Prediction"
    },
    "Decision Tree": {
      "name": "Decision Tree Classifier",
      "description": "Creates a tree-like decision model for classification",
      ...
    }
  }
}
```

**Example:**
```bash
curl http://localhost:5000/api/models
```

---

## 4. Model Information
**Endpoint:** `GET /api/model-info/<model_name>`

**Description:** Get detailed information about a specific model

**Parameters:**
- `model_name` (Required) - Model name (KNN, Decision Tree, Random Forest, SVM, Naive Bayes, Logistic Regression)

**Response:**
```json
{
  "success": true,
  "info": {
    "name": "K-Nearest Neighbors (KNN)",
    "description": "Classifies based on closest neighbors in feature space",
    "instruction": "<h4>How KNN Works:...</h4>",
    "hyperparameters": {"n_neighbors": 5},
    "complexity": "Low Training, High Prediction"
  }
}
```

**Example:**
```bash
curl http://localhost:5000/api/model-info/KNN
```

---

## 5. Train Model
**Endpoint:** `POST /api/train-model`

**Description:** Train selected model on dataset

**Request:**
- Method: POST
- Content-Type: application/json
- Body:
```json
{
  "filename": "20240101_120000_data.csv",
  "model": "KNN",
  "test_size": 0.2
}
```

**Response:**
```json
{
  "success": true,
  "message": "Model trained successfully",
  "data": {
    "model_name": "KNN",
    "evaluation": {
      "accuracy": 0.9667,
      "precision": 0.9667,
      "recall": 0.9667,
      "f1_score": 0.9667,
      "classification_report": {
        "0": {"precision": 1.0, "recall": 1.0},
        "1": {"precision": 0.96, "recall": 0.96}
      }
    },
    "training_info": {
      "train_samples": 120,
      "test_samples": 30,
      "features": 4,
      "classes": 3
    },
    "visualizations": [
      {
        "title": "Confusion Matrix",
        "image": "data:image/png;base64,..."
      },
      {
        "title": "Model Performance Metrics",
        "image": "data:image/png;base64,..."
      }
    ]
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "File not found"
}
```

**Example:**
```bash
curl -X POST -H "Content-Type: application/json" \
  -d '{
    "filename": "20240101_120000_data.csv",
    "model": "KNN",
    "test_size": 0.2
  }' \
  http://localhost:5000/api/train-model
```

---

## 6. Make Prediction
**Endpoint:** `POST /api/predict`

**Description:** Make prediction using trained model

**Request:**
- Method: POST
- Content-Type: application/json
- Body:
```json
{
  "features": [5.1, 3.5, 1.4, 0.2]
}
```

**Response:**
```json
{
  "success": true,
  "prediction": "setosa",
  "probability": 0.95
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "No model trained yet"
}
```

**Example:**
```bash
curl -X POST -H "Content-Type: application/json" \
  -d '{"features": [5.1, 3.5, 1.4, 0.2]}' \
  http://localhost:5000/api/predict
```

---

## 7. Download Report
**Endpoint:** `POST /api/download-report`

**Description:** Generate and download analysis report

**Request:**
- Method: POST
- Content-Type: application/json
- Body:
```json
{
  "report": {
    "model": "KNN",
    "accuracy": 0.9667,
    "features": 4
  }
}
```

**Response:**
- File download (text format)

**Example:**
```bash
curl -X POST -H "Content-Type: application/json" \
  -d '{"report": {"model": "KNN", "accuracy": 0.9667}}' \
  http://localhost:5000/api/download-report \
  > report.txt
```

---

## Models Reference

### Available Model Names:
1. `KNN` - K-Nearest Neighbors (Default)
2. `Decision Tree` - Decision Tree Classifier
3. `Random Forest` - Random Forest Classifier
4. `SVM` - Support Vector Machine
5. `Naive Bayes` - Gaussian Naive Bayes
6. `Logistic Regression` - Logistic Regression

### Request Validation:
- `filename` - Must be uploaded file name (with timestamp)
- `model` - Must be valid model name from list above
- `test_size` - Must be between 0.1 and 0.5
- `features` - Must match number of model input features

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Bad Request (Invalid parameters) |
| 404 | Not Found |
| 500 | Server Error |

---

## Common API Workflows

### Workflow 1: Complete ML Pipeline

```bash
# 1. Upload file
curl -F "file=@data.csv" http://localhost:5000/api/upload

# 2. Get models
curl http://localhost:5000/api/models

# 3. Train model
curl -X POST -H "Content-Type: application/json" \
  -d '{"filename": "...", "model": "KNN", "test_size": 0.2}' \
  http://localhost:5000/api/train-model

# 4. Make prediction
curl -X POST -H "Content-Type: application/json" \
  -d '{"features": [5.1, 3.5, 1.4, 0.2]}' \
  http://localhost:5000/api/predict
```

### Workflow 2: Compare Models

```bash
# Train multiple models
for model in "KNN" "Decision Tree" "Random Forest"; do
  curl -X POST -H "Content-Type: application/json" \
    -d "{\"filename\": \"data.csv\", \"model\": \"$model\", \"test_size\": 0.2}" \
    http://localhost:5000/api/train-model
done
```

---

## Response Format

All API responses follow this format:

**Success:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

**Error:**
```json
{
  "success": false,
  "error": "Error message describing the issue"
}
```

---

## Data Types

### File Upload Response:
- `rows`: Integer
- `columns`: Integer
- `column_names`: Array of strings
- `visualizations`: Array of image objects

### Training Response:
- `accuracy`: Float (0-1)
- `precision`: Float (0-1)
- `recall`: Float (0-1)
- `f1_score`: Float (0-1)

### Prediction Response:
- `prediction`: String (class label)
- `probability`: Float (0-1) or null

---

## Rate Limiting

Currently no rate limiting. Implement as needed with Flask-Limiter:
```python
from flask_limiter import Limiter
limiter = Limiter(app, key_func=lambda: request.remote_addr)
@app.route('/api/train-model', methods=['POST'])
@limiter.limit("5 per minute")
def train_model():
    ...
```

---

## Security Considerations

1. **File Upload:**
   - Only CSV and Excel files allowed
   - Max file size: 50MB
   - Files stored with timestamp prefix

2. **Input Validation:**
   - All parameters validated
   - Model names checked against whitelist
   - Test size validated (0.1-0.5)

3. **Error Handling:**
   - Errors don't expose system paths
   - Generic error messages for security

---

## Future API Additions

- [ ] Batch predictions
- [ ] Model comparison endpoint
- [ ] Feature engineering API
- [ ] Cross-validation statistics
- [ ] Hyperparameter optimization
- [ ] Model persistence (save/load)
- [ ] User authentication
- [ ] Rate limiting

---

**For more information, see README.md and SETUP_GUIDE.md**
