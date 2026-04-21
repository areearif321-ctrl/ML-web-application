"""
Flask Web Application for Machine Learning Model Training and Evaluation
This application allows users to upload datasets, select classification models,
and visualize the results with comprehensive ML pipeline processing.
"""

from flask import Flask, render_template, request, jsonify, send_file
from werkzeug.utils import secure_filename
import os
import json
from datetime import datetime
import traceback

# Import ML processor module
from ml_processor import MLProcessor

# Initialize Flask app
app = Flask(__name__)

# Configuration
UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), '..', 'uploads')
ALLOWED_EXTENSIONS = {'csv', 'xlsx', 'xls'}
MAX_FILE_SIZE = 50 * 1024 * 1024  # 50MB

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_FILE_SIZE

# Create upload folder if it doesn't exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Initialize ML Processor
ml_processor = MLProcessor()

# ==================== Helper Functions ====================

def allowed_file(filename):
    """Check if file has allowed extension"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


def log_processing_step(step_name, details=""):
    """Log processing steps for debugging"""
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    print(f"[{timestamp}] {step_name}: {details}")


# ==================== Routes ====================

@app.route('/')
def index():
    """Render main page"""
    return render_template('index.html')


@app.route('/api/upload', methods=['POST'])
def upload_file():
    """
    Handle file upload
    Returns: JSON with file info and initial data analysis
    """
    try:
        # Check if file is in request
        if 'file' not in request.files:
            log_processing_step("Upload Error", "No file in request")
            return jsonify({'success': False, 'error': 'No file provided'}), 400

        file = request.files['file']

        if file.filename == '':
            log_processing_step("Upload Error", "Empty filename")
            return jsonify({'success': False, 'error': 'No file selected'}), 400

        if not allowed_file(file.filename):
            log_processing_step("Upload Error", f"Invalid file type: {file.filename}")
            return jsonify({
                'success': False,
                'error': 'Invalid file type. Please upload CSV or Excel file'
            }), 400

        # Save file
        filename = secure_filename(file.filename)
        if not filename:
            log_processing_step("Upload Error", "Filename sanitization failed")
            return jsonify({'success': False, 'error': 'Invalid filename'}), 400
            
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S_")
        filename = timestamp + filename
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        
        # Ensure directory exists
        os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
        
        # Save the file
        file.save(filepath)
        
        # Verify file was saved
        if not os.path.exists(filepath):
            log_processing_step("Upload Error", f"File not saved: {filepath}")
            return jsonify({'success': False, 'error': 'Failed to save file'}), 500

        log_processing_step("File Upload", f"Saved as {filename} ({os.path.getsize(filepath)} bytes)")

        # Load and analyze data
        analysis_result = ml_processor.load_and_analyze_data(filepath)

        if not analysis_result['success']:
            log_processing_step("Analysis Error", analysis_result.get('error', 'Unknown error'))
            return jsonify(analysis_result), 400

        # Build response with correct structure
        response_data = {
            'success': True,
            'message': 'File uploaded successfully',
            'data': {
                'analysis': analysis_result.get('analysis', {}),
                'filename': filename
            }
        }

        log_processing_step("Upload Success", f"File: {filename}, Rows: {analysis_result.get('analysis', {}).get('rows', 'N/A')}")
        return jsonify(response_data), 200

    except Exception as e:
        error_msg = f"Upload Error: {str(e)}"
        log_processing_step("Upload Exception", f"{str(e)}\n{traceback.format_exc()}")
        print(traceback.format_exc())  # Print to console for debugging
        return jsonify({'success': False, 'error': error_msg, 'details': str(e)}), 500


@app.route('/api/models', methods=['GET'])
def get_models():
    """
    Get list of available classification models with instructions
    """
    try:
        models = ml_processor.get_available_models()
        return jsonify({
            'success': True,
            'models': models
        }), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/train-model', methods=['POST'])
def train_model():
    """
    Train selected model on uploaded dataset
    Returns: JSON with training results, visualizations, and evaluation metrics
    """
    try:
        data = request.get_json()

        if not data:
            return jsonify({'success': False, 'error': 'No data provided'}), 400

        filename = data.get('filename')
        model_name = data.get('model', 'KNN')
        test_size = float(data.get('test_size', 0.2))

        if not filename:
            return jsonify({'success': False, 'error': 'No filename provided'}), 400

        log_processing_step("Model Training Started", f"Model: {model_name}, Test Size: {test_size}")

        # Get full file path
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)

        if not os.path.exists(filepath):
            return jsonify({'success': False, 'error': 'File not found'}), 400

        # Train model and get results
        training_result = ml_processor.train_and_evaluate_model(
            filepath,
            model_name,
            test_size
        )

        if not training_result['success']:
            return jsonify(training_result), 400

        log_processing_step("Model Training Completed", f"Accuracy: {training_result.get('accuracy', 'N/A')}")

        return jsonify({
            'success': True,
            'message': 'Model trained successfully',
            'data': training_result
        }), 200

    except Exception as e:
        error_msg = f"Training Error: {str(e)}\n{traceback.format_exc()}"
        log_processing_step("Training Error", str(e))
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/predict', methods=['POST'])
def predict():
    """
    Make predictions using trained model
    """
    try:
        data = request.get_json()

        if not data:
            return jsonify({'success': False, 'error': 'No data provided'}), 400

        input_features = data.get('features', [])

        if not input_features:
            return jsonify({'success': False, 'error': 'No features provided'}), 400

        # Make prediction
        prediction_result = ml_processor.predict(input_features)

        if not prediction_result['success']:
            return jsonify(prediction_result), 400

        return jsonify({
            'success': True,
            'prediction': prediction_result['prediction'],
            'probability': prediction_result.get('probability', None)
        }), 200

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/model-info/<model_name>', methods=['GET'])
def get_model_info(model_name):
    """
    Get detailed information about a specific model
    """
    try:
        info = ml_processor.get_model_info(model_name)
        return jsonify({
            'success': True,
            'info': info
        }), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/download-report', methods=['POST'])
def download_report():
    """
    Generate and download a report of the analysis
    """
    try:
        data = request.get_json()
        report_data = data.get('report', {})

        # Create report content
        report_content = generate_report(report_data)

        # Save report to file
        report_filename = f"ML_Report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.txt"
        report_path = os.path.join(app.config['UPLOAD_FOLDER'], report_filename)

        with open(report_path, 'w') as f:
            f.write(report_content)

        return send_file(report_path, as_attachment=True, download_name=report_filename)

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


# ==================== Helper Function for Report ====================

def generate_report(report_data):
    """Generate text report from analysis"""
    report = f"""
{'='*80}
MACHINE LEARNING MODEL ANALYSIS REPORT
Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}
{'='*80}

MODEL INFORMATION:
{json.dumps(report_data, indent=2)}

{'='*80}
End of Report
{'='*80}
"""
    return report


# ==================== Error Handlers ====================

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return jsonify({'success': False, 'error': 'Page not found'}), 404


@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    return jsonify({'success': False, 'error': 'Internal server error'}), 500


# ==================== Main ====================

if __name__ == '__main__':
    print("\n" + "="*80)
    print("Starting ML Web Application...")
    print("="*80)
    app.run(debug=True, host='0.0.0.0', port=5000)
