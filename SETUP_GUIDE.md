# SETUP GUIDE - ML Classification Web Application

## Quick Start (5 minutes)

### Windows Users

1. **Open Command Prompt**
   - Press `Win + R`
   - Type `cmd` and press Enter

2. **Navigate to Project Directory**
   ```cmd
   cd "C:\Users\E-TIME\Desktop\Bitsphile\python practical\ML_web_application_task"
   ```

3. **Install Dependencies**
   ```cmd
   pip install -r requirements.txt
   ```

4. **Run Application**
   ```cmd
   python run.py
   ```

5. **Open in Browser**
   - Go to: `http://localhost:5000`
   - You should see the ML Application homepage

---

## Detailed Installation Guide

### Step 1: Verify Python Installation

```bash
python --version
```

Required: Python 3.8 or higher

If Python is not installed:
- Download from: https://www.python.org/downloads/
- During installation, check "Add Python to PATH"

### Step 2: Verify pip Installation

```bash
pip --version
```

If pip is not available:
```bash
python -m pip install --upgrade pip
```

### Step 3: Create Virtual Environment (Recommended)

```bash
# Navigate to project directory
cd "C:\Users\E-TIME\Desktop\Bitsphile\python practical\ML_web_application_task"

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate
```

### Step 4: Install Dependencies

```bash
pip install -r requirements.txt
```

To verify installation:
```bash
pip list
```

You should see:
- Flask
- pandas
- numpy
- scikit-learn
- matplotlib
- seaborn
- openpyxl
- werkzeug

### Step 5: Run Application

```bash
python run.py
```

Expected output:
```
========================================
Starting ML Classification Web Application
========================================

Application will be available at: http://localhost:5000

Press Ctrl+C to stop the application
========================================
```

### Step 6: Access Application

Open your browser and go to:
```
http://localhost:5000
```

---

## Testing the Application

### Using Sample Dataset

1. Download or use provided: `sample_iris_dataset.csv`
2. In the web interface:
   - Click "Upload Dataset"
   - Select the sample CSV file
   - Click "Upload File"
3. Review data analysis
4. Click "Next: Model Selection"
5. Choose a model (KNN is default)
6. Click "Train Model"
7. View results and visualizations

### Testing Different Models

Try each of these models:
1. KNN - Fast and simple
2. Decision Tree - Interpretable
3. Random Forest - More accurate
4. SVM - Good for complex data
5. Naive Bayes - Very fast
6. Logistic Regression - Linear relationships

---

## Troubleshooting

### Issue 1: "python is not recognized"

**Solution:**
```bash
# Use python3 instead
python3 run.py

# Or reinstall Python with PATH option checked
```

### Issue 2: "No module named 'flask'"

**Solution:**
```bash
# Ensure virtual environment is activated
# Then reinstall requirements
pip install -r requirements.txt

# Or install manually
pip install flask pandas numpy scikit-learn matplotlib seaborn
```

### Issue 3: "Port 5000 is already in use"

**Solution 1: Use different port**
- Edit `run.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)  # Changed 5000 to 5001
```

**Solution 2: Kill process on port 5000**
```bash
# Windows - PowerShell (as Admin)
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process

# Windows - Command Prompt
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Issue 4: Import errors or missing packages

**Solution:**
```bash
# Upgrade pip
python -m pip install --upgrade pip

# Clear pip cache and reinstall
pip cache purge
pip install --no-cache-dir -r requirements.txt
```

### Issue 5: "ModuleNotFoundError: No module named 'app'"

**Solution:**
```bash
# Ensure you're in the correct directory
cd "ML_web_application_task"

# Or run from parent directory
python -m app.app
```

---

## Development Tips

### Enable Debug Mode

For development, debug mode is already enabled. To disable:
```python
# In run.py, change:
app.run(debug=False)
```

### Access Logs

All requests and errors are logged to console. For file logging, add:
```python
import logging
logging.basicConfig(filename='app.log', level=logging.DEBUG)
```

### Testing with Different Datasets

The application works with any CSV or Excel file with:
- At least 2 columns (features and target)
- At least 20-30 rows
- No completely empty columns

---

## Performance Optimization

### For Large Datasets (>10MB):

1. Use Random Forest or SVM
2. Increase test size to 0.3 or 0.4
3. The application uses efficient scikit-learn implementations

### For Slow Connections:

1. Use simpler models (KNN, Naive Bayes)
2. Smaller datasets
3. Pre-process data outside application

---

## File Permissions

### Windows:
Usually not an issue. If permissions error:
```bash
# Run Command Prompt as Administrator
```

### macOS/Linux:
If permission denied:
```bash
chmod +x run.py
./run.py
```

---

## Advanced Configuration

### Custom Model Settings

Edit `app/config.py`:
```python
DEFAULT_MODEL = 'Random Forest'  # Change default
DEFAULT_TEST_SIZE = 0.3          # Change test size
```

### Database Setup

Currently uses file-based storage. For database:
1. Install Flask-SQLAlchemy
2. Modify app.py to use database
3. Store training history

### API Documentation

Access API docs:
```
GET /api/models - Get available models
POST /api/upload - Upload dataset
POST /api/train-model - Train model
GET /api/model-info/<name> - Model information
```

---

## Common Commands

```bash
# Run application
python run.py

# Stop application
Ctrl + C

# Activate virtual environment
venv\Scripts\activate

# Deactivate virtual environment
deactivate

# Install specific package
pip install package_name

# List all installed packages
pip list

# Check Python version
python --version
```

---

## Next Steps

1. ✅ Install dependencies
2. ✅ Run application
3. ✅ Upload sample dataset
4. ✅ Train model
5. ✅ Explore features
6. ✅ Try different models
7. ✅ Experiment with your own datasets

---

## Getting Help

If you encounter issues:

1. Check the **Troubleshooting** section above
2. Review error messages carefully
3. Check [Flask documentation](https://flask.palletsprojects.com/)
4. Check [scikit-learn documentation](https://scikit-learn.org/)
5. Check console output for detailed error messages

---

**Happy Data Science! 🎓📊🤖**
