/**
 * Machine Learning Web Application - Frontend Logic
 * Handles file upload, model selection, training, and result visualization
 */

// ==================== Global Variables ====================

let currentStep = 1;
let uploadedFile = null;
let uploadedFilename = null;
let selectedModel = 'KNN';
let trainingData = null;
let availableModels = {};

// ==================== Initialization ====================

document.addEventListener('DOMContentLoaded', function() {
    console.log('Application initialized');
    initializeEventListeners();
    loadAvailableModels();
});

// ==================== Event Listeners ====================

function initializeEventListeners() {
    // File upload
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    const uploadBtn = document.getElementById('upload-btn');

    // Drag and drop
    uploadArea.addEventListener('click', () => fileInput.click());
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#2ecc71';
    });
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = '#3498db';
    });
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#3498db';
        handleFileSelect(e.dataTransfer.files[0]);
    });

    // File input change
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files[0]);
        }
    });

    // Upload button
    uploadBtn.addEventListener('click', uploadFile);

    // Navigation buttons
    document.getElementById('next-btn-1').addEventListener('click', () => nextStep(1));
    document.getElementById('back-btn-1').addEventListener('click', () => previousStep(1));
    document.getElementById('back-btn-2').addEventListener('click', () => previousStep(2));
    document.getElementById('train-btn').addEventListener('click', trainModel);
    document.getElementById('back-btn-3').addEventListener('click', () => previousStep(3));
    document.getElementById('new-analysis-btn').addEventListener('click', resetApplication);

    // Test size slider
    document.getElementById('test-size-slider').addEventListener('input', function() {
        document.getElementById('test-size-value').textContent = (this.value * 100) + '%';
    });
}

// ==================== File Upload Handlers ====================

function handleFileSelect(file) {
    if (!file) return;

    const allowedTypes = ['text/csv', 'application/vnd.ms-excel', 
                         'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
    
    if (!file.name.match(/\.(csv|xlsx?|xls)$/i)) {
        showStatus('upload-status', 'Invalid file type. Please upload CSV or Excel file.', 'error');
        return;
    }

    uploadedFile = file;
    const uploadArea = document.getElementById('upload-area');
    uploadArea.innerHTML = `
        <div class="upload-icon">
            <i class="fas fa-check-circle"></i>
        </div>
        <p>${file.name}</p>
        <small>${(file.size / 1024 / 1024).toFixed(2)} MB</small>
    `;
    uploadArea.style.borderColor = '#2ecc71';
    
    document.getElementById('upload-btn').disabled = false;
}

async function uploadFile() {
    if (!uploadedFile) {
        showStatus('upload-status', 'Please select a file first.', 'error');
        return;
    }

    showSpinner(true);
    showStatus('upload-status', 'Uploading and analyzing file...', 'info');

    const formData = new FormData();
    formData.append('file', uploadedFile);

    try {
        const response = await fetch('/api/upload', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        console.log('Upload response:', data);

        if (!data.success) {
            showStatus('upload-status', data.error || 'Upload failed', 'error');
            showSpinner(false);
            return;
        }

        uploadedFilename = data.data.filename;
        console.log('File uploaded successfully:', uploadedFilename);
        console.log('Analysis data:', data.data.analysis);
        
        // Display data analysis
        displayDataAnalysis(data.data.analysis);
        
        showStatus('upload-status', 'File uploaded and analyzed successfully!', 'success');
        showSpinner(false);
        
        // Move to next step
        setTimeout(() => nextStep(0), 1000);

    } catch (error) {
        console.error('Upload error details:', error);
        const errorMsg = error.message || 'Unknown error occurred';
        showStatus('upload-status', 'Error uploading file: ' + errorMsg, 'error');
        showSpinner(false);
    }
}

// ==================== Data Display Handlers ====================

function displayDataAnalysis(analysis) {
    const infoContainer = document.getElementById('data-info');
    infoContainer.innerHTML = '';

    // Create info cards
    const cards = [
        { label: 'Total Rows', value: analysis.rows },
        { label: 'Total Columns', value: analysis.columns },
        { label: 'Numerical Features', value: analysis.numerical_features.length },
        { label: 'Categorical Features', value: analysis.categorical_features.length }
    ];

    cards.forEach(card => {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'info-card';
        cardDiv.innerHTML = `
            <h4>${card.label}</h4>
            <div class="value">${card.value}</div>
        `;
        infoContainer.appendChild(cardDiv);
    });

    // Display column names
    const columnsDiv = document.createElement('div');
    columnsDiv.className = 'info-card';
    columnsDiv.innerHTML = `
        <h4>Columns</h4>
        <p style="font-size: 0.95rem; text-align: left;">
            ${analysis.column_names.join(', ')}
        </p>
    `;
    infoContainer.appendChild(columnsDiv);

    // Display visualizations
    displayVisualizations(analysis.visualizations, 'data-visualizations');
}

function displayVisualizations(visualizations, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    if (!visualizations || visualizations.length === 0) {
        return;
    }

    visualizations.forEach(viz => {
        const vizDiv = document.createElement('div');
        vizDiv.className = 'visualization';
        vizDiv.innerHTML = `
            <h3>${viz.title}</h3>
            <img src="${viz.image}" alt="${viz.title}">
        `;
        container.appendChild(vizDiv);
    });
}

// ==================== Model Selection Handlers ====================

async function loadAvailableModels() {
    try {
        const response = await fetch('/api/models');
        const data = await response.json();

        if (!data.success) {
            console.error('Error loading models:', data.error);
            return;
        }

        availableModels = data.models;
        displayModels(data.models);

    } catch (error) {
        console.error('Error:', error);
    }
}

function displayModels(models) {
    const modelsGrid = document.getElementById('models-grid');
    modelsGrid.innerHTML = '';

    Object.entries(models).forEach(([modelName, modelInfo]) => {
        const card = document.createElement('div');
        card.className = 'model-card';
        if (modelName === 'KNN') card.classList.add('selected');
        
        card.innerHTML = `
            <i class="fas fa-check-circle model-checkmark"></i>
            <h3>${modelInfo.name}</h3>
            <p>${modelInfo.description}</p>
            <div style="font-size: 0.85rem; color: #7f8c8d;">
                <p><strong>Complexity:</strong> ${modelInfo.complexity}</p>
            </div>
        `;

        card.addEventListener('click', () => selectModel(modelName, models));
        modelsGrid.appendChild(card);
    });

    // Initialize with KNN selected
    selectModel('KNN', models);
}

function selectModel(modelName, models) {
    // Update selected model
    selectedModel = modelName;

    // Update UI
    document.querySelectorAll('.model-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');

    // Show model information
    const modelInfo = models[modelName];
    const infoPanel = document.getElementById('model-info-panel');
    const instructionsDiv = document.getElementById('model-instructions');
    
    infoPanel.style.display = 'block';
    instructionsDiv.innerHTML = modelInfo.instruction;

    console.log('Selected model:', modelName);
}

// ==================== Model Training Handlers ====================

async function trainModel() {
    if (!uploadedFilename) {
        showStatus('training-status', 'No file uploaded. Please upload a file first.', 'error');
        return;
    }

    if (!selectedModel) {
        showStatus('training-status', 'Please select a model.', 'error');
        return;
    }

    showSpinner(true);
    const trainingProg = document.getElementById('training-progress');
    trainingProg.style.display = 'block';
    showStatus('training-status', 'Training model...', 'info');

    const testSize = parseFloat(document.getElementById('test-size-slider').value);

    try {
        const response = await fetch('/api/train-model', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                filename: uploadedFilename,
                model: selectedModel,
                test_size: testSize
            })
        });

        const data = await response.json();

        if (!data.success) {
            showStatus('training-status', data.error || 'Training failed', 'error');
            trainingProg.style.display = 'none';
            showSpinner(false);
            return;
        }

        trainingData = data.data;
        console.log('Model trained successfully');
        
        // Display training results
        displayTrainingResults(data.data);
        
        trainingProg.style.display = 'none';
        showStatus('result-status', 'Model trained successfully!', 'success');
        showSpinner(false);
        
        // Move to next step
        setTimeout(() => nextStep(2), 500);

    } catch (error) {
        console.error('Error:', error);
        showStatus('training-status', 'Error during training: ' + error.message, 'error');
        trainingProg.style.display = 'none';
        showSpinner(false);
    }
}

function displayTrainingResults(results) {
    // Display training info
    const trainingInfoContainer = document.getElementById('training-info');
    trainingInfoContainer.innerHTML = '';

    const trainingInfo = results.training_info;
    const infoCards = [
        { label: 'Model', value: results.model_name },
        { label: 'Training Samples', value: trainingInfo.train_samples },
        { label: 'Test Samples', value: trainingInfo.test_samples },
        { label: 'Features', value: trainingInfo.features },
        { label: 'Classes', value: trainingInfo.classes }
    ];

    infoCards.forEach(card => {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'info-card';
        cardDiv.innerHTML = `
            <h4>${card.label}</h4>
            <div class="value">${card.value}</div>
        `;
        trainingInfoContainer.appendChild(cardDiv);
    });

    // Display evaluation metrics
    displayMetrics(results.evaluation);

    // Display visualizations
    displayVisualizations(results.visualizations, 'result-visualizations');

    // Show download and prediction sections
    document.getElementById('download-btn').style.display = 'inline-flex';
    document.getElementById('metrics-container').style.display = 'block';
}

function displayMetrics(evaluation) {
    const metricsGrid = document.getElementById('metrics-grid');
    metricsGrid.innerHTML = '';

    const metrics = [
        { label: 'Accuracy', value: evaluation.accuracy.toFixed(4) },
        { label: 'Precision', value: evaluation.precision.toFixed(4) },
        { label: 'Recall', value: evaluation.recall.toFixed(4) },
        { label: 'F1 Score', value: evaluation.f1_score.toFixed(4) }
    ];

    metrics.forEach(metric => {
        const card = document.createElement('div');
        card.className = 'metric-card';
        card.innerHTML = `
            <h4>${metric.label}</h4>
            <div class="value">${metric.value}</div>
        `;
        metricsGrid.appendChild(card);
    });
}

// ==================== Navigation Functions ====================

function nextStep(currentStepNum) {
    currentStep = currentStepNum + 1;
    updateStepDisplay();
    window.scrollTo(0, 0);
}

function previousStep(stepNum) {
    currentStep = stepNum;
    updateStepDisplay();
    window.scrollTo(0, 0);
}

function updateStepDisplay() {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show current section
    const currentSection = document.getElementById(`step-${currentStep}`);
    if (currentSection) {
        currentSection.classList.add('active');
    }
}

function resetApplication() {
    // Reset variables
    currentStep = 1;
    uploadedFile = null;
    uploadedFilename = null;
    selectedModel = 'KNN';
    trainingData = null;

    // Reset UI
    document.getElementById('upload-area').innerHTML = `
        <div class="upload-icon">
            <i class="fas fa-cloud-upload-alt"></i>
        </div>
        <p>Drag & drop your file here or click to browse</p>
        <input type="file" id="file-input" accept=".csv,.xlsx,.xls" style="display: none;">
        <small>Supported formats: CSV, Excel (.xlsx, .xls)</small>
    `;
    document.getElementById('upload-area').style.borderColor = '#3498db';
    document.getElementById('upload-btn').disabled = true;
    document.getElementById('file-input').value = '';

    document.getElementById('data-info').innerHTML = '';
    document.getElementById('data-visualizations').innerHTML = '';
    document.getElementById('training-info').innerHTML = '';
    document.getElementById('metrics-grid').innerHTML = '';
    document.getElementById('result-visualizations').innerHTML = '';
    document.getElementById('model-instructions').innerHTML = '';
    document.getElementById('model-info-panel').style.display = 'none';
    document.getElementById('download-btn').style.display = 'none';
    document.getElementById('metrics-container').style.display = 'none';

    // Clear messages
    document.getElementById('upload-status').style.display = 'none';
    document.getElementById('training-status').style.display = 'none';
    document.getElementById('result-status').style.display = 'none';

    // Re-initialize event listeners
    initializeEventListeners();
    loadAvailableModels();

    // Go back to step 1
    updateStepDisplay();
    window.scrollTo(0, 0);
}

// ==================== Utility Functions ====================

function showStatus(elementId, message, type) {
    const statusElement = document.getElementById(elementId);
    statusElement.textContent = message;
    statusElement.className = `status-message ${type}`;
    statusElement.style.display = 'block';
}

function showSpinner(show) {
    const spinner = document.getElementById('spinner');
    if (show) {
        spinner.style.display = 'block';
    } else {
        spinner.style.display = 'none';
    }
}

/**
 * Event delegation for file input after reset
 */
document.addEventListener('change', function(e) {
    if (e.target.id === 'file-input') {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files[0]);
        }
    }
});

document.addEventListener('click', function(e) {
    if (e.target.id === 'upload-area' || (e.target.parentElement && e.target.parentElement.id === 'upload-area')) {
        const fileInput = document.getElementById('file-input');
        if (fileInput) fileInput.click();
    }
});
