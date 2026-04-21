# User Guide - ML Classification Web Application

## Table of Contents
1. [Getting Started](#getting-started)
2. [Interface Overview](#interface-overview)
3. [Step-by-Step Usage](#step-by-step-usage)
4. [Understanding Results](#understanding-results)
5. [Model Selection Guide](#model-selection-guide)
6. [Tips & Tricks](#tips--tricks)
7. [FAQ](#faq)

---

## Getting Started

### System Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Working Python 3.8+ installation
- Internet not required after setup

### First Run
1. Follow SETUP_GUIDE.md to install and run
2. Open `http://localhost:5000` in browser
3. You'll see the ML Classification Platform homepage

---

## Interface Overview

### Navigation
The application is divided into 4 main steps:

**Step 1: Upload Dataset**
- Upload your data file
- View file information

**Step 2: Data Analysis**
- Examine dataset statistics
- View data visualizations
- Understand feature distributions

**Step 3: Model Selection**
- Choose classification algorithm
- Read model instructions
- Configure training parameters

**Step 4: Training & Evaluation**
- View training results
- Analyze performance metrics
- See visualizations
- Make predictions

### Key UI Elements

**Upload Area**
- Large drop zone for files
- Click or drag-drop to upload
- Shows file size and name

**Model Cards**
- Clickable model selection
- Shows model description
- Displays algorithm complexity

**Visualizations**
- Interactive charts
- Model performance metrics
- Predictions comparison

**Metrics Display**
- Accuracy, Precision, Recall
- F1-Score
- Classification report

---

## Step-by-Step Usage

### Step 1: Upload Your Dataset

#### Preparing Your Data
Your dataset should have:
- CSV or Excel format
- At least 2 columns (features and target)
- At least 20-30 rows (more is better)
- No completely empty columns

#### Recommended Format
```
feature1,feature2,feature3,feature4,target
5.1,3.5,1.4,0.2,setosa
4.9,3.0,1.4,0.2,setosa
...
```

#### Upload Process
1. Click the upload area OR drag-drop file
2. Select your CSV/Excel file
3. Click "Upload File" button
4. Wait for processing

#### What Happens During Upload
- File is validated
- Data is loaded
- Automatic analysis begins
- Statistics calculated
- Visualizations generated

### Step 2: Review Data Analysis

#### Information Cards
Shows:
- **Total Rows**: Number of samples
- **Total Columns**: Number of features + target
- **Numerical Features**: Count of numeric attributes
- **Categorical Features**: Count of text attributes
- **Columns**: List of all column names

#### Visualizations
The app automatically generates charts:

**1. Target Distribution** (if categorical)
- Bar chart showing class counts
- Helps identify imbalanced data

**2. Feature Distributions** (first 3 numerical)
- Histograms showing feature patterns
- Identify outliers or skewed data

**3. Correlation Heatmap** (if multiple features)
- Shows relationships between features
- Red = positive correlation
- Blue = negative correlation

#### Tips
- Look for class imbalance (unequal class distribution)
- Check for missing values
- Understand feature ranges and distributions

### Step 3: Select Classification Model

#### Reading Model Information
When you select a model, see:
- **How it works**: Algorithm explanation
- **Best for**: Recommended use cases
- **Advantages**: Strengths
- **Disadvantages**: Limitations
- **Complexity**: Training and prediction time

#### Model Descriptions

**KNN (K-Nearest Neighbors)** ⭐ Default
- Votes among nearest neighbors
- Fast training, moderate prediction
- Good for most classification tasks

**Decision Tree** 🌳
- Creates decision rules
- Very interpretable
- Can overfit easily

**Random Forest** 🌲🌲🌲
- Ensemble of trees
- More robust than single tree
- Handles complex patterns

**SVM** ⚡
- Finds optimal separating line
- Good for high-dimensional data
- May be slow with large datasets

**Naive Bayes** 🚀
- Based on probability theory
- Very fast
- Works well with text

**Logistic Regression** 📈
- Statistical approach
- Simple and fast
- Assumes linear relationships

#### Test Size Selection
- **Default**: 20% (80% training, 20% testing)
- **Smaller**: More training data, less testing (10-15%)
- **Larger**: More testing data, less training (30-40%)

**When to adjust:**
- Small datasets (100-500): use 15%
- Large datasets (>10,000): use 30%
- Very large datasets: use 40%

### Step 4: Train & Evaluate Model

#### Training Process
The application performs:
1. **Data Preprocessing**
   - Handles missing values
   - Encodes categorical data
   - Scales features

2. **Model Training**
   - Fits algorithm to data
   - Learns patterns

3. **Evaluation**
   - Tests on unseen data
   - Calculates metrics

#### Understanding Results

**Training Information Cards**
- **Model**: Selected algorithm
- **Training Samples**: Rows used for training
- **Test Samples**: Rows used for testing
- **Features**: Number of input variables
- **Classes**: Number of prediction categories

**Performance Metrics**

| Metric | Meaning | Good Value |
|--------|---------|-----------|
| Accuracy | % of correct predictions | 80%+ |
| Precision | % of positive predictions correct | 80%+ |
| Recall | % of actual positives found | 80%+ |
| F1-Score | Balance of precision & recall | 0.8+ |

**Confusion Matrix**
Shows:
- True Positives: Correctly predicted positive
- False Positives: Incorrectly predicted positive
- True Negatives: Correctly predicted negative
- False Negatives: Incorrectly predicted negative

**Performance Visualization**
Bar chart comparing all metrics visually

**Predictions Comparison**
Line plot showing predicted vs actual values

---

## Understanding Results

### Good Performance
Indicators:
- Accuracy > 85%
- Balanced precision and recall
- Diagonal-heavy confusion matrix
- Few false positives/negatives

### Poor Performance
Indicators:
- Accuracy < 60%
- Very different precision and recall
- Off-diagonal confusion matrix entries
- Many misclassifications

### Why Performance Might Be Poor
1. **Small dataset** - Need more data
2. **Imbalanced classes** - Some classes underrepresented
3. **Poor features** - Features don't predict target
4. **Model mismatch** - Wrong algorithm for data
5. **Data issues** - Missing values, outliers

### How to Improve
1. Try different models
2. Collect more data
3. Engineer better features
4. Handle missing values
5. Remove outliers
6. Adjust test size

---

## Model Selection Guide

### Quick Decision Tree

**For Your First Try:**
→ Use KNN (default)

**If You Want Interpretability:**
→ Use Decision Tree or Logistic Regression

**If You Have Complex Data:**
→ Use Random Forest or SVM

**If You Need Speed:**
→ Use Naive Bayes or Logistic Regression

**If You Have High-Dimensional Data:**
→ Use SVM or Logistic Regression

### Performance vs Speed

| Model | Training | Prediction | Accuracy |
|-------|----------|-----------|----------|
| Naive Bayes | Fastest | Fastest | Medium |
| Logistic Reg | Fast | Fast | Medium-High |
| KNN | Fastest | Slow | Medium-High |
| Decision Tree | Fast | Fast | Medium |
| Random Forest | Moderate | Moderate | High |
| SVM | Slow | Moderate | High |

### Dataset Size Recommendations

| Size | Recommendation |
|------|-----------------|
| 50-100 | KNN, Decision Tree |
| 100-1000 | All models work well |
| 1000-10000 | Prefer RF, SVM |
| 10000+ | Any model, SVM preferred |

### Feature Type Recommendations

| Type | Recommendation |
|------|-----------------|
| Numerical only | SVM, KNN |
| Mixed types | Random Forest, Decision Tree |
| High dimensions | SVM, Logistic Regression |
| Few features | Decision Tree |
| Many features | Random Forest, SVM |

---

## Tips & Tricks

### Data Preparation Tips

**1. Clean Your Data**
- Remove duplicate rows
- Handle missing values
- Remove obvious outliers
- Use consistent formatting

**2. Choose Good Features**
- Include relevant features
- Remove redundant features
- Avoid too many features
- Ensure features vary (not all same value)

**3. Balance Classes**
- Avoid huge imbalances
- If imbalanced, try different models
- Consider collecting more data

### Model Training Tips

**1. Try Multiple Models**
- Don't settle for first result
- Compare different algorithms
- See which works best

**2. Adjust Test Size**
- Smaller test size = more training data
- Larger test size = better evaluation
- Try 15%, 20%, 30%

**3. Evaluate Comprehensively**
- Don't just look at accuracy
- Check precision and recall
- Study confusion matrix
- Visualize predictions

### Common Mistakes to Avoid

❌ **Using all data as test set**
- Leads to overfitting
- Unrealistic performance

❌ **Ignoring class imbalance**
- Model biased to majority class
- Poor minority class performance

❌ **Too small datasets**
- Model overfits
- Poor generalization

❌ **Not scaling features**
- Affects distance-based models (KNN, SVM)
- Application handles this

❌ **Selecting model before seeing data**
- Choose model based on data characteristics
- Analyze data first

---

## FAQ

### Q: What's the best model?
**A:** There's no universally "best" model. It depends on:
- Your dataset characteristics
- Your accuracy requirements
- Performance vs speed tradeoff
- Interpretability needs

### Q: How much data do I need?
**A:** Minimum 20-30 rows, ideally 100+ rows. More data = better results.

### Q: Can I use this for regression?
**A:** No, this app is for classification only. For regression, modify the code.

### Q: What if my accuracy is very low?
**A:** Try:
1. Using different models
2. Collecting more data
3. Better feature engineering
4. Checking for data quality issues

### Q: Can I make predictions after training?
**A:** The app supports single predictions. For batch predictions, use Python directly.

### Q: Why is prediction slow?
**A:** Depends on model selected. KNN is slower at prediction. Try Random Forest or SVM.

### Q: Can I save the trained model?
**A:** Currently not in UI. Models are retained during session. Modify code to save to disk.

### Q: How do I upload very large files?
**A:** Max file size is 50MB. For larger files:
1. Sample the data
2. Pre-process external
3. Split into smaller files

### Q: What do negative numbers mean in metrics?
**A:** Metrics are always 0-1. Negative numbers shouldn't appear.

### Q: Can multiple users use simultaneously?
**A:** Yes, Flask handles multiple connections. Each user has separate data.

### Q: How do I reset the application?
**A:** Click "New Analysis" button to start fresh with new dataset.

### Q: Can I modify the models?
**A:** Yes! Edit `app/ml_processor.py` to add custom models.

### Q: Is my data secure?
**A:** Data is stored locally in uploads folder during session. Files can be deleted manually.

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Ctrl+V | Paste (in file selection) |
| Enter | Submit forms |
| Tab | Navigate between fields |
| Click area | Expand/collapse sections |

---

## Accessibility

The application includes:
- Semantic HTML for screen readers
- Color contrast compliance
- Keyboard navigation support
- ARIA labels where needed

---

## Performance Expectations

| Action | Time |
|--------|------|
| File upload (1MB) | 1-2 seconds |
| Data analysis | 2-3 seconds |
| Model training (1000 rows) | 1-5 seconds |
| Model training (10K rows) | 10-30 seconds |
| Visualization generation | 2-5 seconds |

---

## When to Use Different Models

### KNN - Use when:
- You have small to medium dataset
- You want quick results
- Your data has clear clusters

### Decision Tree - Use when:
- You need interpretable results
- You have categorical features
- You want simple rules

### Random Forest - Use when:
- You have complex data
- You want accuracy
- You don't need interpretability

### SVM - Use when:
- You have high-dimensional data
- You have distinct classes
- You're okay with longer training time

### Naive Bayes - Use when:
- You need very fast training
- You have text/categorical data
- You want probabilistic output

### Logistic Regression - Use when:
- You have linear relationships
- You need fast inference
- You want probability scores

---

## For More Help

- **Technical Issues**: See SETUP_GUIDE.md
- **API Details**: See API_REFERENCE.md
- **Project Overview**: See README.md
- **Code Questions**: Read code comments in app files

---

**Enjoy using the ML Classification Platform! 🎉**
