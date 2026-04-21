# ML Classification Web Application

A comprehensive, interactive web application for machine learning model training and evaluation using Flask and scikit-learn.

## Features

✨ **Interactive Web Interface**
- User-friendly drag-and-drop file upload
- Real-time data analysis and visualization
- Step-by-step ML pipeline display

🤖 **Multiple Classification Models**
- K-Nearest Neighbors (KNN) - Default
- Decision Tree
- Random Forest
- Support Vector Machine (SVM)
- Naive Bayes
- Logistic Regression

📊 **Comprehensive Data Analysis**
- Automatic data type detection
- Missing value handling
- Feature distribution visualizations
- Correlation heatmaps
- Statistical summaries

🎯 **Model Training & Evaluation**
- Automated data preprocessing
- Train-test split configuration
- Multiple evaluation metrics (Accuracy, Precision, Recall, F1-Score)
- Confusion matrix visualization
- Performance comparison charts

📈 **Advanced Visualizations**
- Bar charts for categorical data
- Histograms for numerical features
- Heatmaps for correlations
- Confusion matrices
- Metrics comparison charts
- Predictions vs Actual charts

📚 **Model Instructions**
- Detailed explanation for each algorithm
- How each model works
- Advantages and disadvantages
- Hyperparameter information

## Project Structure

```
ML_web_application_task/
├── app/
│   ├── __init__.py
│   ├── app.py                 # Flask application main file
│   ├── ml_processor.py        # Machine learning logic
│   ├── templates/
│   │   └── index.html         # Main HTML template
│   └── static/
│       ├── css/
│       │   └── style.css      # Styling
│       └── js/
│           └── script.js      # Frontend logic
├── uploads/                   # Directory for uploaded files
├── run.py                     # Application entry point
├── requirements.txt           # Python dependencies
└── README.md                  # Documentation
```

## Installation & Setup

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

### Step 1: Install Dependencies

```bash
# Navigate to project directory
cd ML_web_application_task

# Install required packages
pip install -r requirements.txt
```

### Step 2: Run the Application

```bash
# Method 1: Using run.py (Recommended)
python run.py

# Method 2: Direct execution
python -m app.app
```

### Step 3: Access the Application

Open your web browser and navigate to:
```
http://localhost:5000
```

## Usage Guide

### 1️⃣ Upload Dataset
- Click on the upload area or drag & drop a file
- Supported formats: CSV, Excel (.xlsx, .xls)
- The application automatically analyzes the dataset

### 2️⃣ Review Data Analysis
- View dataset statistics
- Check for missing values
- Examine feature distributions
- Analyze feature correlations

### 3️⃣ Select Classification Model
- Choose from 6 different algorithms
- Read detailed instructions for each model
- Adjust test set size (default: 20%)
- KNN is selected by default

### 4️⃣ Train Model
- Click "Train Model" button
- Application processes the entire ML pipeline:
  - Data preprocessing
  - Feature scaling
  - Train-test split
  - Model training
  - Model evaluation

### 5️⃣ Evaluate Results
- Review performance metrics
- Study visualizations:
  - Confusion matrix
  - Performance metrics chart
  - Predictions vs actual
- Download detailed report

## Available Models

### K-Nearest Neighbors (KNN)
- **Best for:** Small to medium datasets
- **Training:** Very fast
- **Prediction:** Moderate
- **Complexity:** Low training, High prediction
- **Default:** Yes

### Decision Tree
- **Best for:** Non-linear relationships
- **Training:** Fast
- **Prediction:** Very fast
- **Complexity:** Medium training, Fast prediction

### Random Forest
- **Best for:** Complex problems
- **Training:** Moderate
- **Prediction:** Moderate
- **Complexity:** High training, Medium prediction

### Support Vector Machine (SVM)
- **Best for:** High-dimensional data
- **Training:** Slow
- **Prediction:** Moderate
- **Complexity:** High training, Medium prediction

### Naive Bayes
- **Best for:** Text classification, fast prediction
- **Training:** Very fast
- **Prediction:** Very fast
- **Complexity:** Very low training, Very fast prediction

### Logistic Regression
- **Best for:** Linear relationships
- **Training:** Fast
- **Prediction:** Very fast
- **Complexity:** Low training, Fast prediction

## Evaluation Metrics Explained

- **Accuracy:** Percentage of correct predictions
- **Precision:** Percentage of positive predictions that are correct
- **Recall:** Percentage of actual positives correctly identified
- **F1-Score:** Harmonic mean of precision and recall

## Sample Datasets

You can test the application with sample datasets:

### Sample 1: Iris Dataset
- 150 samples, 4 features
- 3 classes (setosa, versicolor, virginica)
- Common benchmark dataset

### Sample 2: Titanic Dataset
- Passenger survival prediction
- Multiple categorical and numerical features

### Sample 3: Wine Classification
- Wine quality classification
- 11 features
- 6 or more classes

## Key Features Explanation

### Data Preprocessing
The application automatically:
- Handles missing values (mean for numerical, mode for categorical)
- Encodes categorical variables using Label Encoding
- Performs feature scaling (StandardScaler) for distance-based algorithms

### ML Pipeline
Each training process follows this sequence:
1. Data Loading
2. Exploratory Data Analysis
3. Data Preprocessing
4. Feature-Target Separation
5. Train-Test Split
6. Feature Scaling (when applicable)
7. Model Training
8. Predictions
9. Evaluation

### Visualizations
The application generates multiple charts:
- **Input Data Visualizations:**
  - Target distribution
  - Feature distributions
  - Correlation heatmaps

- **Result Visualizations:**
  - Confusion matrix
  - Performance metrics
  - Predictions comparison

## Troubleshooting

### Issue: Port 5000 already in use
```bash
# Change port in run.py or use environment variable
export FLASK_ENV=development
export FLASK_APP=app.app
flask run --port 5001
```

### Issue: Module not found
```bash
# Verify all packages are installed
pip install -r requirements.txt

# Check installed packages
pip list
```

### Issue: File upload fails
- Ensure file is CSV or Excel format
- Check file is not corrupted
- Verify sufficient disk space

### Issue: Model training fails
- Ensure dataset has sufficient samples (minimum 20-30)
- Check for datasets with only one class
- Verify all features are numerical or categorical

## Performance Tips

- **Large datasets:** Use Random Forest or SVM
- **Real-time prediction:** Use Naive Bayes or Logistic Regression
- **Accurate results:** Use Random Forest
- **Interpretability:** Use Decision Tree or Logistic Regression
- **High-dimensional data:** Use SVM or Logistic Regression

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## System Requirements

- CPU: 2+ cores
- RAM: 2GB minimum, 4GB recommended
- Storage: 500MB for application and dependencies
- Internet: Not required after installation

## Future Enhancements

- [ ] Clustering models (K-means, DBSCAN)
- [ ] Regression models
- [ ] Feature engineering tools
- [ ] Hyperparameter tuning UI
- [ ] Cross-validation statistics
- [ ] ROC curves
- [ ] Feature importance plots
- [ ] Model comparison
- [ ] Export trained models
- [ ] Batch predictions

## Code Structure

### app.py
Contains Flask routes and API endpoints:
- `/` - Main page
- `/api/upload` - File upload
- `/api/models` - Get available models
- `/api/train-model` - Train selected model
- `/api/model-info/<model_name>` - Model information

### ml_processor.py
Core ML logic:
- Data loading and analysis
- Data preprocessing
- Model training and evaluation
- Visualization generation
- Prediction handling

### index.html
Frontend structure:
- Step 1: File upload
- Step 2: Data analysis
- Step 3: Model selection
- Step 4: Training and results

### script.js
Client-side logic:
- File handling
- API communication
- UI updates
- Visualization rendering

### style.css
Complete styling:
- Responsive design
- Dark theme with gradients
- Mobile-friendly layout

## License

This project is for educational purposes.

## Support

For issues or questions:
1. Check the Troubleshooting section
2. Review the code comments
3. Check Flask and scikit-learn documentation

## Credits

Built with:
- **Flask** - Web framework
- **scikit-learn** - ML algorithms
- **pandas** - Data manipulation
- **matplotlib & seaborn** - Data visualization
- **Bootstrap concepts** - Responsive design

---

**Happy Machine Learning! 🚀**
