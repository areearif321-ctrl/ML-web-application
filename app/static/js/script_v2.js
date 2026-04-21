/**
 * Machine Learning Web Application - Frontend Logic v2
 * Enhanced step-by-step dashboard with progress tracking
 */

// ==================== Global Variables ====================

let currentStep = 1;
let uploadedFile = null;
let uploadedFilename = null;
let selectedModel = 'KNN';
let trainingData = null;
let availableModels = {};
let completedSteps = [];

// Step configuration
const STEPS = {
    1: { name: 'Upload', status: 'not-started' },
    2: { name: 'Analyze', status: 'not-started' },
    3: { name: 'Model', status: 'not-started' },
    4: { name: 'Results', status: 'not-started' }
};

// ==================== Initialization ====================

document.addEventListener('DOMContentLoaded', function() {
    console.log('[INIT] Application initialized');
    initializeEventListeners();
    loadAvailableModels();
    updateStepIndicators();
    activateStep(1);
});

// ==================== Step Navigation ====================

function activateStep(stepNumber) {
    console.log(`[STEP] Activating step ${stepNumber}`);
    
    if (stepNumber < 1 || stepNumber > 4) return;
    
    // Update current step
    currentStep = stepNumber;
    
    // Update step indicators
    updateStepIndicators();
    
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show current section
    const currentSection = document.getElementById(`step-${stepNumber}`);
    if (currentSection) {
        console.log(`[STEP] Showing section: step-${stepNumber}`);
        currentSection.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function completeStep(stepNumber) {
    console.log(`[STEP] Completing step ${stepNumber}`);
    
    if (!completedSteps.includes(stepNumber)) {
        completedSteps.push(stepNumber);
    }
    
    updateStepIndicators();
    
    // Auto-move to next step after brief delay
    setTimeout(() => {
        if (stepNumber < 4) {
            activateStep(stepNumber + 1);
        }
    }, 500);
}

function updateStepIndicators() {
    for (let i = 1; i <= 4; i++) {
        const indicator = document.getElementById(`step-indicator-${i}`);
        if (!indicator) continue;
        
        indicator.classList.remove('active', 'completed');
        
        if (i === currentStep) {
            indicator.classList.add('active');
        } else if (completedSteps.includes(i)) {
            indicator.classList.add('completed');
        }
    }
}

// ==================== Event Listeners ====================

function initializeEventListeners() {
    // File upload
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    const uploadBtn = document.getElementById('upload-btn');

    if (uploadArea) {
        // Drag and drop
        uploadArea.addEventListener('click', () => {
            const input = document.getElementById('file-input');
            if (input) input.click();
        });
        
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
    }

    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleFileSelect(e.target.files[0]);
            }
        });
    }

    if (uploadBtn) {
        uploadBtn.addEventListener('click', uploadFile);
    }

    // Navigation buttons
    const nextBtn1 = document.getElementById('next-btn-1');
    const backBtn1 = document.getElementById('back-btn-1');
    const backBtn2 = document.getElementById('back-btn-2');
    const trainBtn = document.getElementById('train-btn');
    const backBtn3 = document.getElementById('back-btn-3');
    const newAnalysisBtn = document.getElementById('new-analysis-btn');

    if (nextBtn1) nextBtn1.addEventListener('click', () => completeStep(2));
    if (backBtn1) backBtn1.addEventListener('click', () => activateStep(1));
    if (backBtn2) backBtn2.addEventListener('click', () => activateStep(2));
    if (trainBtn) trainBtn.addEventListener('click', trainModel);
    if (backBtn3) backBtn3.addEventListener('click', () => activateStep(3));
    if (newAnalysisBtn) newAnalysisBtn.addEventListener('click', resetApplication);

    // Test size slider
    const testSizeSlider = document.getElementById('test-size-slider');
    if (testSizeSlider) {
        testSizeSlider.addEventListener('input', function() {
            const valueSpan = document.getElementById('test-size-value');
            if (valueSpan) {
                valueSpan.textContent = (this.value * 100) + '%';
            }
        });
    }
}

// ==================== File Upload Handlers ====================

function handleFileSelect(file) {
    if (!file) {
        console.error('[FILE] No file selected');
        return;
    }

    console.log(`[FILE] File selected: ${file.name} (${file.size} bytes)`);

    if (!file.name.match(/\.(csv|xlsx?|xls)$/i)) {
        console.error('[FILE] Invalid file type:', file.name);
        showStatus('upload-status', 'Invalid file type. Please upload CSV or Excel file.', 'error');
        return;
    }

    uploadedFile = file;
    const uploadArea = document.getElementById('upload-area');
    
    if (uploadArea) {
        uploadArea.innerHTML = `
            <div class="upload-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <p><strong>${file.name}</strong></p>
            <small>${(file.size / 1024 / 1024).toFixed(2)} MB</small>
        `;
        uploadArea.style.borderColor = '#2ecc71';
    }
    
    const uploadBtn = document.getElementById('upload-btn');
    if (uploadBtn) {
        uploadBtn.disabled = false;
    }
}

async function uploadFile() {
    console.log('[UPLOAD] Starting file upload');
    
    if (!uploadedFile) {
        console.error('[UPLOAD] No file selected');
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

        console.log(`[UPLOAD] Response status: ${response.status}`);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        console.log('[UPLOAD] Response:', data);

        if (!data.success) {
            const errorMsg = data.error || 'Upload failed';
            console.error('[UPLOAD] Error:', errorMsg);
            showStatus('upload-status', errorMsg, 'error');
            showSpinner(false);
            return;
        }

        uploadedFilename = data.data.filename;
        console.log('[UPLOAD] File uploaded:', uploadedFilename);
        
        // Display data analysis
        displayDataAnalysis(data.data.analysis);
        
        showStatus('upload-status', 'File uploaded and analyzed successfully!', 'success');
        showSpinner(false);
        
        // Complete step 1 and move to step 2
        completeStep(1);

    } catch (error) {
        console.error('[UPLOAD] Error:', error);
        const errorMsg = error.message || 'Unknown error occurred';
        showStatus('upload-status', 'Error uploading file: ' + errorMsg, 'error');
        showSpinner(false);
    }
}

// ==================== Data Display Handlers ====================

function displayDataAnalysis(analysis) {
    console.log('[DISPLAY] Displaying data analysis');
    
    const infoContainer = document.getElementById('data-info');
    if (!infoContainer) return;
    
    infoContainer.innerHTML = '';

    // Create info cards
    const cards = [
        { label: 'Total Rows', value: analysis.rows, icon: 'fa-list' },
        { label: 'Total Columns', value: analysis.columns, icon: 'fa-columns' },
        { label: 'Numerical Features', value: analysis.numerical_features.length, icon: 'fa-calculator' },
        { label: 'Categorical Features', value: analysis.categorical_features.length, icon: 'fa-tags' }
    ];

    cards.forEach(card => {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'info-card';
        cardDiv.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                <i class="fas ${card.icon}"></i>
                <h4 style="margin: 0;">${card.label}</h4>
            </div>
            <div class="value">${card.value}</div>
        `;
        infoContainer.appendChild(cardDiv);
    });

    // Display column names
    const columnsDiv = document.createElement('div');
    columnsDiv.className = 'info-card';
    columnsDiv.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
            <i class="fas fa-database"></i>
            <h4 style="margin: 0;">Dataset Columns</h4>
        </div>
        <p style="font-size: 0.95rem; text-align: left; margin: 0;">
            ${analysis.column_names.join(', ')}
        </p>
    `;
    infoContainer.appendChild(columnsDiv);

    // Display visualizations
    if (analysis.visualizations && analysis.visualizations.length > 0) {
        console.log(`[DISPLAY] Displaying ${analysis.visualizations.length} visualizations`);
        displayVisualizations(analysis.visualizations, 'data-visualizations');
    }
}

function displayVisualizations(visualizations, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';

    if (!visualizations || visualizations.length === 0) {
        console.log('[DISPLAY] No visualizations to display');
        return;
    }

    console.log(`[DISPLAY] Creating ${visualizations.length} visualization elements`);
    
    visualizations.forEach((viz, index) => {
        if (!viz.image) {
            console.warn(`[DISPLAY] Visualization ${index} has no image`);
            return;
        }
        
        const vizDiv = document.createElement('div');
        vizDiv.className = 'visualization';
        vizDiv.innerHTML = `
            <h3>${viz.title}</h3>
            <img src="${viz.image}" alt="${viz.title}" loading="lazy">
        `;
        container.appendChild(vizDiv);
    });
}

// ==================== Model Selection Handlers ====================

async function loadAvailableModels() {
    console.log('[MODELS] Loading available models');
    
    try {
        const response = await fetch('/api/models');
        const data = await response.json();

        if (!data.success) {
            console.error('[MODELS] Error loading models:', data.error);
            return;
        }

        console.log('[MODELS] Loaded models:', Object.keys(data.models));
        availableModels = data.models;
        displayModels(data.models);

    } catch (error) {
        console.error('[MODELS] Error:', error);
    }
}

function displayModels(models) {
    console.log('[DISPLAY] Displaying model cards');
    
    const modelsGrid = document.getElementById('models-grid');
    if (!modelsGrid) return;
    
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

        card.addEventListener('click', () => selectModel(modelName, card, models));
        modelsGrid.appendChild(card);
    });

    // Initialize with KNN selected
    selectedModel = 'KNN';
    updateModelInfo('KNN', models);
}

function selectModel(modelName, cardElement, models) {
    console.log(`[SELECT] Model selected: ${modelName}`);
    
    // Update selected model
    selectedModel = modelName;

    // Update UI - remove selected from all cards
    document.querySelectorAll('.model-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selected to clicked card
    cardElement.classList.add('selected');

    // Show model information
    updateModelInfo(modelName, models);
}

function updateModelInfo(modelName, models) {
    const modelInfo = models[modelName];
    const infoPanel = document.getElementById('model-info-panel');
    const instructionsDiv = document.getElementById('model-instructions');
    
    if (infoPanel && instructionsDiv) {
        infoPanel.style.display = 'block';
        instructionsDiv.innerHTML = modelInfo.instruction;
    }

    console.log(`[SELECT] Model info updated for: ${modelName}`);
}

// ==================== Model Training Handlers ====================

async function trainModel() {
    console.log(`[TRAIN] Starting model training: ${selectedModel}`);
    
    if (!uploadedFilename) {
        console.error('[TRAIN] No file uploaded');
        showStatus('training-status', 'No file uploaded. Please upload a file first.', 'error');
        return;
    }

    if (!selectedModel) {
        console.error('[TRAIN] No model selected');
        showStatus('training-status', 'Please select a model.', 'error');
        return;
    }

    showSpinner(true);
    const trainingProg = document.getElementById('training-progress');
    if (trainingProg) trainingProg.style.display = 'block';
    
    showStatus('training-status', 'Training model...', 'info');

    const testSize = parseFloat(document.getElementById('test-size-slider').value);
    console.log(`[TRAIN] Parameters - Model: ${selectedModel}, Test Size: ${testSize}, File: ${uploadedFilename}`);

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

        console.log(`[TRAIN] Response status: ${response.status}`);

        const data = await response.json();

        if (!data.success) {
            const errorMsg = data.error || 'Training failed';
            console.error('[TRAIN] Error:', errorMsg);
            showStatus('training-status', errorMsg, 'error');
            if (trainingProg) trainingProg.style.display = 'none';
            showSpinner(false);
            return;
        }

        trainingData = data.data;
        console.log('[TRAIN] Model trained successfully');
        
        // Display training results
        displayTrainingResults(data.data);
        
        if (trainingProg) trainingProg.style.display = 'none';
        showStatus('result-status', 'Model trained successfully!', 'success');
        showSpinner(false);
        
        // Complete step 3 and move to step 4
        completeStep(3);

    } catch (error) {
        console.error('[TRAIN] Error:', error);
        showStatus('training-status', 'Error during training: ' + error.message, 'error');
        if (trainingProg) trainingProg.style.display = 'none';
        showSpinner(false);
    }
}

function displayTrainingResults(results) {
    console.log('[DISPLAY] Displaying training results');
    
    // Display training info
    const trainingInfoContainer = document.getElementById('training-info');
    if (trainingInfoContainer) {
        trainingInfoContainer.innerHTML = '';

        const trainingInfo = results.training_info;
        const infoCards = [
            { label: 'Model', value: results.model_name, icon: 'fa-brain' },
            { label: 'Training Samples', value: trainingInfo.train_samples, icon: 'fa-graduation-cap' },
            { label: 'Test Samples', value: trainingInfo.test_samples, icon: 'fa-flask' },
            { label: 'Features', value: trainingInfo.features, icon: 'fa-sliders-h' },
            { label: 'Classes', value: trainingInfo.classes, icon: 'fa-sitemap' }
        ];

        infoCards.forEach(card => {
            const cardDiv = document.createElement('div');
            cardDiv.className = 'info-card';
            cardDiv.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                    <i class="fas ${card.icon}"></i>
                    <h4 style="margin: 0;">${card.label}</h4>
                </div>
                <div class="value">${card.value}</div>
            `;
            trainingInfoContainer.appendChild(cardDiv);
        });
    }

    // Display evaluation metrics
    displayMetrics(results.evaluation);

    // Display visualizations
    if (results.visualizations && results.visualizations.length > 0) {
        console.log(`[DISPLAY] Displaying ${results.visualizations.length} training visualizations`);
        displayVisualizations(results.visualizations, 'result-visualizations');
    }

    // Show download and metrics sections
    const downloadBtn = document.getElementById('download-btn');
    const metricsContainer = document.getElementById('metrics-container');
    
    if (downloadBtn) downloadBtn.style.display = 'inline-flex';
    if (metricsContainer) metricsContainer.style.display = 'block';
}

function displayMetrics(evaluation) {
    console.log('[DISPLAY] Displaying metrics');
    
    const metricsGrid = document.getElementById('metrics-grid');
    if (!metricsGrid) return;
    
    metricsGrid.innerHTML = '';

    const metrics = [
        { label: 'Accuracy', value: evaluation.accuracy.toFixed(4), icon: 'fa-bullseye' },
        { label: 'Precision', value: evaluation.precision.toFixed(4), icon: 'fa-check' },
        { label: 'Recall', value: evaluation.recall.toFixed(4), icon: 'fa-search' },
        { label: 'F1 Score', value: evaluation.f1_score.toFixed(4), icon: 'fa-star' }
    ];

    metrics.forEach(metric => {
        const card = document.createElement('div');
        card.className = 'metric-card';
        card.innerHTML = `
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                <i class="fas ${metric.icon}"></i>
                <h4 style="margin: 0;">${metric.label}</h4>
            </div>
            <div class="value">${metric.value}</div>
        `;
        metricsGrid.appendChild(card);
    });
}

// ==================== Navigation Functions ====================

function resetApplication() {
    console.log('[RESET] Resetting application');
    
    // Reset variables
    currentStep = 1;
    uploadedFile = null;
    uploadedFilename = null;
    selectedModel = 'KNN';
    trainingData = null;
    completedSteps = [];

    // Reset UI
    const uploadArea = document.getElementById('upload-area');
    if (uploadArea) {
        uploadArea.innerHTML = `
            <div class="upload-icon">
                <i class="fas fa-cloud-upload-alt"></i>
            </div>
            <p>Drag & drop your file here or click to browse</p>
            <input type="file" id="file-input" accept=".csv,.xlsx,.xls" style="display: none;">
            <small>Supported formats: CSV, Excel (.xlsx, .xls)</small>
        `;
        uploadArea.style.borderColor = '#3498db';
    }
    
    const uploadBtn = document.getElementById('upload-btn');
    if (uploadBtn) uploadBtn.disabled = true;
    
    const fileInput = document.getElementById('file-input');
    if (fileInput) fileInput.value = '';

    document.getElementById('data-info').innerHTML = '';
    document.getElementById('data-visualizations').innerHTML = '';
    document.getElementById('training-info').innerHTML = '';
    document.getElementById('metrics-grid').innerHTML = '';
    document.getElementById('result-visualizations').innerHTML = '';
    document.getElementById('model-instructions').innerHTML = '';
    
    const modelInfoPanel = document.getElementById('model-info-panel');
    if (modelInfoPanel) modelInfoPanel.style.display = 'none';
    
    const downloadBtn = document.getElementById('download-btn');
    if (downloadBtn) downloadBtn.style.display = 'none';
    
    const metricsContainer = document.getElementById('metrics-container');
    if (metricsContainer) metricsContainer.style.display = 'none';

    // Clear messages
    const uploadStatus = document.getElementById('upload-status');
    const trainingStatus = document.getElementById('training-status');
    const resultStatus = document.getElementById('result-status');
    
    if (uploadStatus) uploadStatus.style.display = 'none';
    if (trainingStatus) trainingStatus.style.display = 'none';
    if (resultStatus) resultStatus.style.display = 'none';

    // Re-initialize
    initializeEventListeners();
    loadAvailableModels();
    updateStepIndicators();
    activateStep(1);
    
    console.log('[RESET] Application reset complete');
}

// ==================== Utility Functions ====================

function showStatus(elementId, message, type) {
    const statusElement = document.getElementById(elementId);
    if (statusElement) {
        statusElement.textContent = message;
        statusElement.className = `status-message ${type}`;
        statusElement.style.display = 'block';
        console.log(`[STATUS] ${type.toUpperCase()}: ${message}`);
    }
}

function showSpinner(show) {
    const spinner = document.getElementById('spinner');
    if (spinner) {
        spinner.style.display = show ? 'block' : 'none';
    }
}

/**
 * Event delegation for file input
 */
document.addEventListener('change', function(e) {
    if (e.target.id === 'file-input') {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files[0]);
        }
    }
});

document.addEventListener('click', function(e) {
    const uploadArea = document.getElementById('upload-area');
    if (uploadArea && (e.target === uploadArea || uploadArea.contains(e.target))) {
        const fileInput = document.getElementById('file-input');
        if (fileInput) fileInput.click();
    }
});
