"""
Configuration module for ML Web Application
Contains settings and configuration variables
"""

import os
from datetime import timedelta

# Base directory
BASE_DIR = os.path.abspath(os.path.dirname(__file__))

# Upload settings
UPLOAD_FOLDER = os.path.join(BASE_DIR, '..', 'uploads')
ALLOWED_EXTENSIONS = {'csv', 'xlsx', 'xls'}
MAX_FILE_SIZE = 50 * 1024 * 1024  # 50MB

# Flask settings
DEBUG = True
TESTING = False
SECRET_KEY = 'ml-webapp-secret-key-2024'

# Session settings
PERMANENT_SESSION_LIFETIME = timedelta(hours=24)
SESSION_COOKIE_SECURE = False
SESSION_COOKIE_HTTPONLY = True

# ML settings
DEFAULT_MODEL = 'KNN'
DEFAULT_TEST_SIZE = 0.2
RANDOM_STATE = 42

# Visualization settings
FIGURE_DPI = 100
FIGURE_FORMAT = 'png'

# Ensure upload folder exists
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
