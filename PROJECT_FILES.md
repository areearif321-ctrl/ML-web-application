# Project File Structure Reference

## Quick Navigation

```
ML_web_application_task/
│
├── 📄 Documentation & Guides
│   ├── README.md                 ← Start here! Project overview
│   ├── SETUP_GUIDE.md           ← Installation and setup instructions
│   ├── USER_GUIDE.md            ← How to use the application
│   ├── API_REFERENCE.md         ← API endpoints documentation
│   ├── PROJECT_FILES.md         ← This file
│   └── .env.template            ← Environment variables template
│
├── 📦 Python Backend
│   ├── run.py                   ← Entry point (run this to start)
│   ├── requirements.txt         ← Python dependencies list
│   └── app/
│       ├── __init__.py          ← Package initialization
│       ├── app.py               ← Main Flask application
│       ├── ml_processor.py      ← ML algorithms and logic
│       ├── config.py            ← Configuration settings
│       │
│       ├── templates/
│       │   └── index.html       ← Web interface
│       │
│       └── static/
│           ├── css/
│           │   └── style.css    ← Frontend styling
│           ├── js/
│           │   └── script.js    ← Frontend logic
│           └── images/          ← (For future use)
│
├── 📊 Data & Uploads
│   ├── uploads/                 ← Uploaded dataset storage
│   ├── sample_iris_dataset.csv  ← Sample dataset for testing
│   └── (Generated files)        ← Temp files during processing
│
└── ⚙️  Configuration
    └── .env.template            ← Environment config template
```

---

## File Descriptions

### Root Level Files

#### `run.py`
- **Purpose**: Main entry point for the application
- **Usage**: `python run.py`
- **Contains**: Flask app initialization and server startup
- **Edit for**: Changing default port or debug mode

#### `requirements.txt`
- **Purpose**: Lists all Python package dependencies
- **Usage**: `pip install -r requirements.txt`
- **Contains**: Package names and versions
- **Edit for**: Adding/removing dependencies

#### `README.md`
- **Purpose**: Project overview and main documentation
- **Read first**: Yes, after downloading
- **Contains**: Features, usage, troubleshooting
- **Length**: Comprehensive (15-20 min read)

#### `SETUP_GUIDE.md`
- **Purpose**: Step-by-step installation instructions
- **Read after**: README.md
- **Contains**: Windows/macOS/Linux setup, troubleshooting
- **Length**: Detailed (10-15 min read)

#### `USER_GUIDE.md`
- **Purpose**: How to use the application
- **Read when**: Starting first use
- **Contains**: Step-by-step usage, model explanations, tips
- **Length**: Comprehensive (20-30 min read)

#### `API_REFERENCE.md`
- **Purpose**: API endpoint documentation
- **Read when**: Building tools with the app
- **Contains**: Endpoint details, request/response formats
- **Length**: Reference document (10-15 min read)

#### `PROJECT_FILES.md`
- **Purpose**: This file - file structure and descriptions
- **Use for**: Understanding project organization

#### `.env.template`
- **Purpose**: Template for environment variables
- **Usage**: Copy to `.env` and modify as needed
- **Contains**: Configuration options

#### `sample_iris_dataset.csv`
- **Purpose**: Test dataset for application
- **Usage**: Upload in Step 1 to test features
- **Size**: 150 plant measurements
- **Format**: CSV with 5 columns

---

### Backend Files

#### `app/app.py` - Main Flask Application
- **Lines**: ~400
- **Purpose**: Flask routes and API endpoints
- **Key Functions**:
  - `index()` - Render main page
  - `upload_file()` - Handle file uploads
  - `train_model()` - Train ML model
  - `predict()` - Make predictions
  - `get_models()` - List available models
- **Edit for**: Adding new routes, modifying API
- **Do NOT edit**: Unless you understand Flask

#### `app/ml_processor.py` - ML Core Logic
- **Lines**: ~800
- **Purpose**: All machine learning operations
- **Key Classes**:
  - `MLProcessor` - Main class for ML operations
- **Key Methods**:
  - `load_and_analyze_data()` - Load dataset
  - `train_and_evaluate_model()` - Complete pipeline
  - `predict()` - Make predictions
  - `_get_model()` - Return model instance
- **Edit for**: Adding new models, changing algorithms
- **Common Edits**: Change model hyperparameters

#### `app/config.py` - Configuration
- **Lines**: ~30
- **Purpose**: Central configuration repository
- **Contains**:
  - File upload settings
  - ML model settings
  - Flask settings
- **Edit for**: Changing default values
- **Example**: `DEFAULT_MODEL = 'Random Forest'`

#### `app/__init__.py` - Package Initializer
- **Lines**: 1
- **Purpose**: Marks app as Python package
- **Edit**: Usually not needed

---

### Frontend Files

#### `app/templates/index.html` - Web Interface
- **Lines**: ~400
- **Purpose**: HTML structure for web app
- **Key Sections**:
  - Header
  - File upload section
  - Data analysis display
  - Model selection
  - Results display
  - Footer
- **Edit for**: Changing layout or adding elements
- **Use**: Basic HTML knowledge

#### `app/static/css/style.css` - Styling
- **Lines**: ~700
- **Purpose**: Complete CSS styling
- **Features**:
  - Responsive design
  - Dark theme with gradients
  - Animation and transitions
  - Mobile-friendly
- **Edit for**: Changing colors, layout, fonts
- **Use**: CSS knowledge

#### `app/static/js/script.js` - Client-Side Logic
- **Lines**: ~600
- **Purpose**: Frontend logic and API communication
- **Key Functions**:
  - `handleFileSelect()` - File upload handling
  - `uploadFile()` - API call for upload
  - `trainModel()` - API call for training
  - `displayResults()` - Display results
- **Edit for**: Adding features, changing UI behavior
- **Use**: JavaScript knowledge

---

### Data & Storage

#### `uploads/` Directory
- **Purpose**: Store uploaded datasets
- **Contents**: CSV/Excel files with timestamp prefixes
- **Cleanup**: Safe to delete old files
- **Access**: Only during training session

#### `sample_iris_dataset.csv`
- **Purpose**: Ready-to-use test dataset
- **Origin**: Iris flower dataset
- **Size**: 150 rows × 5 columns
- **Classes**: 3 (setosa, versicolor, virginica)
- **Use**: For testing before using real data

---

## Code Dependencies

### External Libraries Used

```
Flask 2.3.3           - Web framework
pandas 2.0.3          - Data manipulation
numpy 1.24.3          - Numerical computing
scikit-learn 1.3.0    - ML algorithms
matplotlib 3.7.2      - Plotting library
seaborn 0.12.2        - Statistical visualization
openpyxl 3.1.2        - Excel file handling
werkzeug 2.3.7        - WSGI utilities
```

### Built-in Python Libraries
- `os` - File operations
- `json` - JSON handling
- `io` - File I/O
- `base64` - Image encoding
- `datetime` - Timestamps
- `warnings` - Warning control
- `traceback` - Error tracking

---

## Common Edit Locations

### To Add a New Model
File: `app/ml_processor.py`
Function: `_get_model()`
Changes:
```python
models = {
    'My Model': MyModelClass(),  # Add this line
    ...
}
```

### To Change Default Model
File: `app/config.py`
Change:
```python
DEFAULT_MODEL = 'My Model'  # Was 'KNN'
```

### To Change Default Port
File: `run.py`
Change:
```python
app.run(port=5001)  # Was 5000
```

### To Change Upload Size Limit
File: `app/config.py`
Change:
```python
MAX_FILE_SIZE = 100 * 1024 * 1024  # 100MB instead of 50MB
```

### To Change Color Scheme
File: `app/static/css/style.css`
Find and modify:
```css
--primary-color: #new_color;
--secondary-color: #another_color;
```

### To Disable Debug Mode
File: `run.py`
Change:
```python
app.run(debug=False)
```

---

## File Statistics

| Category | Files | Lines of Code | Purpose |
|----------|-------|--------------|---------|
| Backend | 3 | ~1200 | ML & Flask |
| Frontend | 3 | ~1700 | HTML/CSS/JS |
| Config | 2 | ~60 | Settings |
| Data | 1 | 150 | Test data |
| Docs | 5 | ~2000 | Documentation |
| **Total** | **14** | **~5110** | **Complete App** |

---

## Development Workflow

### For Adding Features

1. **Planning**
   - Decide on feature
   - Check where it fits
   - Update documentation

2. **Backend Changes**
   - Edit `app.py` (routes)
   - Edit `ml_processor.py` (logic)
   - Edit `config.py` (settings)

3. **Frontend Changes**
   - Edit `index.html` (structure)
   - Edit `style.css` (styling)
   - Edit `script.js` (functionality)

4. **Testing**
   - Restart `run.py`
   - Test in browser
   - Check console for errors

5. **Documentation**
   - Update README.md
   - Update USER_GUIDE.md
   - Update API_REFERENCE.md

### For Adding Models

1. **Backend**: Add to `_get_model()` in `ml_processor.py`
2. **Config**: Update `DEFAULT_MODEL` if desired
3. **Frontend**: Auto-populates from API
4. **Docs**: Update model list in README.md

---

## Version Control (Git)

### Files to Ignore
```
uploads/*           # User data
.env               # Secrets
__pycache__/       # Python cache
*.pyc              # Python bytecode
.DS_Store          # macOS files
venv/              # Virtual env
*.log              # Log files
```

### Suggested `.gitignore` Entry
```
# Environment
.env
.env.local

# Python
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
venv/

# Project specific
uploads/
*.log
.DS_Store
```

---

## Project Maintenance

### Regular Tasks

**Weekly:**
- Review error logs
- Delete old uploads
- Test with new data

**Monthly:**
- Update dependencies: `pip list --outdated`
- Backup important data
- Test all features

**Quarterly:**
- Update libraries: `pip install -r requirements.txt --upgrade`
- Review and optimize code
- Add new models if needed

---

## Troubleshooting File Issues

### Missing Files
- Check file names match exactly
- Ensure not in wrong subdirectory
- Recreate from template if needed

### Permission Errors
- Check folder permissions
- Run as administrator (Windows)
- Check disk space

### Large Uploads Fail
- File size exceeds 50MB limit
- Check `config.py` MAX_FILE_SIZE setting

### Import Errors
- Verify all packages installed
- Check Python path
- Restart application

---

## Backup Strategy

### Important Files to Backup
```
config.py           # Your custom settings
sample_iris_dataset.csv  # Test data
User datasets       # Uploaded files
```

### Backup Command
```bash
# Backup project
tar -czf ml_app_backup.tar.gz .

# Or using 7-Zip (Windows)
7z a ml_app_backup.7z .
```

---

## File Size Overview

| File | Size |
|------|------|
| app.py | ~15 KB |
| ml_processor.py | ~30 KB |
| index.html | ~8 KB |
| style.css | ~20 KB |
| script.js | ~18 KB |
| sample_iris_dataset.csv | ~4 KB |
| **Total Code** | **~100 KB** |

---

## For Support

- **Setup Issues** → SETUP_GUIDE.md
- **Usage Questions** → USER_GUIDE.md
- **API Issues** → API_REFERENCE.md
- **Feature Details** → README.md
- **Code Details** → Read source code comments

---

**Last Updated**: December 2024
**Version**: 1.0
**Status**: Production Ready ✅

---

**Happy Coding! 🚀**
