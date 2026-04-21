"""
Main Entry Point for ML Web Application
Run this file to start the Flask application
"""

import sys
import os

# Add app directory to path
app_dir = os.path.join(os.path.dirname(__file__), 'app')
sys.path.insert(0, app_dir)

# Import and run Flask app
from app import app

if __name__ == '__main__':
    print("\n" + "="*80)
    print("Starting ML Classification Web Application")
    print("="*80)
    print("\nApplication will be available at: http://localhost:5000")
    print("\nPress Ctrl+C to stop the application")
    print("="*80 + "\n")
    
    app.run(debug=True, host='0.0.0.0', port=5000)
