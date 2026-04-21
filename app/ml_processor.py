"""
Machine Learning Processor Module
Handles data loading, preprocessing, model training, and evaluation
"""

import pandas as pd
import numpy as np

# Configure matplotlib to use non-interactive backend for server environments
import matplotlib
matplotlib.use('Agg')  # Use Agg backend for server-side rendering

import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.neighbors import KNeighborsClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.naive_bayes import GaussianNB
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    confusion_matrix, classification_report, roc_auc_score, roc_curve
)
import io
import base64
from datetime import datetime
import warnings
import traceback

warnings.filterwarnings('ignore')

# Configure matplotlib
plt.style.use('default')  # Use default style for better compatibility
sns.set_palette("husl")


class MLProcessor:
    """
    Machine Learning Processor for classification tasks
    Handles the complete ML pipeline: data loading, preprocessing, training, and evaluation
    """

    def __init__(self):
        """Initialize ML Processor"""
        self.data = None
        self.X_train = None
        self.X_test = None
        self.y_train = None
        self.y_test = None
        self.model = None
        self.scaler = None
        self.label_encoders = {}
        self.model_name = None
        self.feature_names = []
        self.target_name = None
        self.categorical_features = []
        self.numerical_features = []

    # ==================== Data Loading and Analysis ====================

    def load_and_analyze_data(self, filepath):
        """
        Load dataset and perform initial analysis
        Returns: JSON with data info and visualizations
        """
        try:
            print(f"[ML] Loading file: {filepath}")
            
            # Load data based on file extension
            if filepath.lower().endswith('.csv'):
                self.data = pd.read_csv(filepath)
                print(f"[ML] CSV file loaded: {self.data.shape}")
            elif filepath.lower().endswith(('.xlsx', '.xls')):
                self.data = pd.read_excel(filepath)
                print(f"[ML] Excel file loaded: {self.data.shape}")
            else:
                return {'success': False, 'error': 'Unsupported file format. Use CSV or Excel.'}

            # Check if data is loaded correctly
            if self.data is None or self.data.empty:
                return {'success': False, 'error': 'Dataset is empty. Please upload a file with data.'}

            print(f"[ML] Data shape: {self.data.shape}")
            print(f"[ML] Data columns: {self.data.columns.tolist()}")

            # Perform analysis
            analysis = self._analyze_dataset()

            return {
                'success': True,
                'analysis': analysis
            }

        except FileNotFoundError:
            return {'success': False, 'error': f"File not found: {filepath}"}
        except Exception as e:
            error_msg = f"Error loading data: {str(e)}"
            print(f"[ML ERROR] {error_msg}")
            import traceback
            print(traceback.format_exc())
            return {'success': False, 'error': error_msg}

    def _analyze_dataset(self):
        """Analyze dataset and extract key information"""
        analysis = {}

        # Basic info
        analysis['rows'] = int(self.data.shape[0])
        analysis['columns'] = int(self.data.shape[1])
        analysis['column_names'] = self.data.columns.tolist()

        # Data types
        analysis['dtypes'] = self.data.dtypes.astype(str).to_dict()

        # Missing values
        missing_values = self.data.isnull().sum().to_dict()
        analysis['missing_values'] = {str(k): int(v) for k, v in missing_values.items()}

        # Statistical summary
        analysis['statistics'] = self.data.describe().to_dict()

        # Identify categorical and numerical features
        self.categorical_features = self.data.select_dtypes(include=['object']).columns.tolist()
        self.numerical_features = self.data.select_dtypes(include=[np.number]).columns.tolist()

        analysis['categorical_features'] = self.categorical_features
        analysis['numerical_features'] = self.numerical_features

        # Generate visualizations
        visualizations = self._generate_data_visualizations()
        analysis['visualizations'] = visualizations

        return analysis

    def _generate_data_visualizations(self):
        """Generate visualizations for data exploration"""
        visualizations = []

        try:
            # 1. Target Distribution (if identifiable)
            if len(self.categorical_features) > 0:
                try:
                    target_col = self.categorical_features[0]
                    value_counts = self.data[target_col].value_counts()
                    if len(value_counts) > 0:
                        viz = self._create_bar_chart(
                            value_counts,
                            title=f"Distribution of {target_col}",
                            xlabel=target_col,
                            ylabel="Count"
                        )
                        visualizations.append({
                            'title': f'Target Distribution - {target_col}',
                            'image': viz
                        })
                except Exception as e:
                    print(f"[VIZ] Warning: Could not create distribution chart: {e}")

            # 2. Feature Distributions (numerical)
            if len(self.numerical_features) > 0:
                # Take first 3 numerical features for visualization
                for feature in self.numerical_features[:3]:
                    try:
                        if self.data[feature].notna().sum() > 0:  # Check if there's data
                            figured = self._create_histogram(
                                self.data[feature].dropna(),
                                title=f"Distribution of {feature}",
                                xlabel=feature,
                                ylabel="Frequency"
                            )
                            visualizations.append({
                                'title': f'Feature Distribution - {feature}',
                                'image': figured
                            })
                    except Exception as e:
                        print(f"[VIZ] Warning: Could not create histogram for {feature}: {e}")

            # 3. Correlation heatmap (if multiple numerical features)
            if len(self.numerical_features) > 1:
                try:
                    corr_data = self.data[self.numerical_features].corr()
                    viz = self._create_heatmap(
                        corr_data,
                        title="Feature Correlation Heatmap",
                        cmap="coolwarm"
                    )
                    visualizations.append({
                        'title': 'Correlation Heatmap',
                        'image': viz
                    })
                except Exception as e:
                    print(f"[VIZ] Warning: Could not create correlation heatmap: {e}")

        except Exception as e:
            print(f"[VIZ ERROR] Error generating visualizations: {str(e)}")
            # Continue without visualizations rather than failing

        return visualizations

    # ==================== Data Preprocessing ====================

    def _preprocess_data(self):
        """Preprocess data: handle missing values, encode categorical variables"""
        df = self.data.copy()

        # Handle missing values
        for col in df.columns:
            if df[col].isnull().sum() > 0:
                if col in self.numerical_features:
                    df[col].fillna(df[col].mean(), inplace=True)
                else:
                    df[col].fillna(df[col].mode()[0] if not df[col].mode().empty else 'Unknown', inplace=True)

        # Encode categorical variables
        for feature in self.categorical_features:
            if feature in df.columns:
                le = LabelEncoder()
                df[feature] = le.fit_transform(df[feature].astype(str))
                self.label_encoders[feature] = le

        return df

    def _prepare_features_and_target(self, df, target_column):
        """
        Prepare features and target variable
        Assumes last column is target if not specified
        """
        if target_column not in df.columns:
            # Use last column as target
            target_column = df.columns[-1]

        self.target_name = target_column
        X = df.drop(target_column, axis=1)
        y = df[target_column]

        # Encode target if categorical
        if y.dtype == 'object':
            le = LabelEncoder()
            y = le.fit_transform(y)
            self.label_encoders['target'] = le

        self.feature_names = X.columns.tolist()

        return X, y, target_column

    # ==================== Model Training and Evaluation ====================

    def train_and_evaluate_model(self, filepath, model_name, test_size):
        """
        Complete ML pipeline: preprocessing, training, evaluation
        Returns: JSON with results and visualizations
        """
        try:
            # Load data if not already loaded
            if self.data is None:
                if filepath.endswith('.csv'):
                    self.data = pd.read_csv(filepath)
                else:
                    self.data = pd.read_excel(filepath)

            # Identify features and target
            self.categorical_features = self.data.select_dtypes(include=['object']).columns.tolist()
            self.numerical_features = self.data.select_dtypes(include=[np.number]).columns.tolist()

            # Preprocess data
            df_processed = self._preprocess_data()

            # Prepare features and target
            X, y, target_col = self._prepare_features_and_target(df_processed, None)

            # Check if there's variation in target
            if len(np.unique(y)) < 2:
                return {'success': False, 'error': 'Target variable has insufficient class variation'}

            # Train-test split
            self.X_train, self.X_test, self.y_train, self.y_test = train_test_split(
                X, y, test_size=test_size, random_state=42, stratify=y
            )

            # Feature scaling
            self.scaler = StandardScaler()
            self.X_train_scaled = self.scaler.fit_transform(self.X_train)
            self.X_test_scaled = self.scaler.transform(self.X_test)

            # Select and train model
            self.model_name = model_name
            self.model = self._get_model(model_name)

            # Different scaling for different models
            if model_name in ['KNN', 'SVM', 'Logistic Regression']:
                self.model.fit(self.X_train_scaled, self.y_train)
                y_pred = self.model.predict(self.X_test_scaled)
            else:
                self.model.fit(self.X_train, self.y_train)
                y_pred = self.model.predict(self.X_test)

            # Evaluate model
            evaluation = self._evaluate_model(y_pred)

            # Generate visualizations
            visualizations = self._generate_result_visualizations(y_pred)

            return {
                'success': True,
                'model_name': model_name,
                'evaluation': evaluation,
                'visualizations': visualizations,
                'training_info': {
                    'train_samples': int(len(self.X_train)),
                    'test_samples': int(len(self.X_test)),
                    'features': len(self.feature_names),
                    'classes': int(len(np.unique(self.y_test)))
                }
            }

        except Exception as e:
            return {'success': False, 'error': f"Error in training: {str(e)}"}

    def _get_model(self, model_name):
        """Get and initialize classification model"""
        models = {
            'KNN': KNeighborsClassifier(n_neighbors=5),
            'Decision Tree': DecisionTreeClassifier(random_state=42, max_depth=10),
            'Random Forest': RandomForestClassifier(n_estimators=100, random_state=42),
            'SVM': SVC(kernel='rbf', probability=True, random_state=42),
            'Naive Bayes': GaussianNB(),
            'Logistic Regression': LogisticRegression(max_iter=1000, random_state=42)
        }

        if model_name not in models:
            # Default to KNN
            return models['KNN']

        return models[model_name]

    def _evaluate_model(self, y_pred):
        """Calculate evaluation metrics"""
        accuracy = accuracy_score(self.y_test, y_pred)
        precision = precision_score(self.y_test, y_pred, average='weighted', zero_division=0)
        recall = recall_score(self.y_test, y_pred, average='weighted', zero_division=0)
        f1 = f1_score(self.y_test, y_pred, average='weighted', zero_division=0)

        evaluation = {
            'accuracy': float(accuracy),
            'precision': float(precision),
            'recall': float(recall),
            'f1_score': float(f1),
            'classification_report': classification_report(
                self.y_test, y_pred, output_dict=True, zero_division=0
            )
        }

        return evaluation

    def _generate_result_visualizations(self, y_pred):
        """Generate visualizations of model results"""
        visualizations = []

        try:
            # 1. Confusion Matrix
            cm = confusion_matrix(self.y_test, y_pred)
            viz = self._create_confusion_matrix_plot(cm)
            visualizations.append({
                'title': 'Confusion Matrix',
                'image': viz
            })

            # 2. Model Performance Metrics
            viz = self._create_metrics_bar_chart(self.y_test, y_pred)
            visualizations.append({
                'title': 'Model Performance Metrics',
                'image': viz
            })

            # 3. Predictions vs Actual
            viz = self._create_predictions_comparison(self.y_test, y_pred)
            visualizations.append({
                'title': 'Predictions vs Actual',
                'image': viz
            })

        except Exception as e:
            print(f"Error generating result visualizations: {str(e)}")

        return visualizations

    # ==================== Prediction ====================

    def predict(self, features):
        """Make prediction using trained model"""
        try:
            if self.model is None:
                return {'success': False, 'error': 'No model trained yet'}

            # Convert to array and scale if necessary
            features_array = np.array(features).reshape(1, -1)

            if self.model_name in ['KNN', 'SVM', 'Logistic Regression']:
                features_scaled = self.scaler.transform(features_array)
                prediction = self.model.predict(features_scaled)[0]

                # Get probability if available
                if hasattr(self.model, 'predict_proba'):
                    proba = self.model.predict_proba(features_scaled)[0]
                    probability = float(np.max(proba))
                else:
                    probability = None
            else:
                prediction = self.model.predict(features_array)[0]

                if hasattr(self.model, 'predict_proba'):
                    proba = self.model.predict_proba(features_array)[0]
                    probability = float(np.max(proba))
                else:
                    probability = None

            # Decode if target was encoded
            if 'target' in self.label_encoders:
                prediction = self.label_encoders['target'].inverse_transform([int(prediction)])[0]

            return {
                'success': True,
                'prediction': str(prediction),
                'probability': probability
            }

        except Exception as e:
            return {'success': False, 'error': f"Prediction error: {str(e)}"}

    # ==================== Model Information ====================

    def get_available_models(self):
        """Get list of available models with descriptions"""
        models = {
            'KNN': {
                'name': 'K-Nearest Neighbors (KNN)',
                'description': 'Classifies based on closest neighbors in feature space',
                'instruction': '''
                <h4>How KNN Works:</h4>
                <ul>
                    <li><strong>Algorithm:</strong> Non-parametric, instance-based learning</li>
                    <li><strong>How it works:</strong> Finds the K nearest neighbors to a new point and uses the majority class</li>
                    <li><strong>K value:</strong> Default is 5 neighbors</li>
                    <li><strong>Best for:</strong> Small to medium datasets with clear decision boundaries</li>
                    <li><strong>Advantages:</strong> Simple, no training phase, works well for multi-class problems</li>
                    <li><strong>Disadvantages:</strong> Slow prediction, sensitive to feature scaling</li>
                </ul>
                ''',
                'hyperparameters': {'n_neighbors': 5},
                'complexity': 'Low Training, High Prediction'
            },
            'Decision Tree': {
                'name': 'Decision Tree Classifier',
                'description': 'Creates a tree-like decision model for classification',
                'instruction': '''
                <h4>How Decision Tree Works:</h4>
                <ul>
                    <li><strong>Algorithm:</strong> Recursive partitioning of feature space</li>
                    <li><strong>How it works:</strong> Splits data based on feature values to minimize impurity</li>
                    <li><strong>Tree depth:</strong> Limited to prevent overfitting</li>
                    <li><strong>Best for:</strong> Non-linear relationships, interpretable models</li>
                    <li><strong>Advantages:</strong> Easy to understand, handles non-linear patterns</li>
                    <li><strong>Disadvantages:</strong> Prone to overfitting, unstable with small changes</li>
                </ul>
                ''',
                'hyperparameters': {'max_depth': 10},
                'complexity': 'Medium Training, Fast Prediction'
            },
            'Random Forest': {
                'name': 'Random Forest Classifier',
                'description': 'Ensemble of decision trees for robust classification',
                'instruction': '''
                <h4>How Random Forest Works:</h4>
                <ul>
                    <li><strong>Algorithm:</strong> Ensemble of multiple decision trees</li>
                    <li><strong>How it works:</strong> Creates multiple trees and averages predictions</li>
                    <li><strong>Bootstrap sampling:</strong> Each tree trained on random data samples</li>
                    <li><strong>Best for:</strong> Complex problems, handles high-dimensional data well</li>
                    <li><strong>Advantages:</strong> Robust, handles overfitting, feature importance</li>
                    <li><strong>Disadvantages:</strong> Less interpretable, slower prediction</li>
                </ul>
                ''',
                'hyperparameters': {'n_estimators': 100},
                'complexity': 'High Training, Medium Prediction'
            },
            'SVM': {
                'name': 'Support Vector Machine (SVM)',
                'description': 'Finds optimal hyperplane for classification',
                'instruction': '''
                <h4>How SVM Works:</h4>
                <ul>
                    <li><strong>Algorithm:</strong> Kernel-based method for classification</li>
                    <li><strong>How it works:</strong> Finds the best separating hyperplane between classes</li>
                    <li><strong>Support vectors:</strong> Data points closest to the decision boundary</li>
                    <li><strong>Best for:</strong> High-dimensional data, binary and multi-class</li>
                    <li><strong>Advantages:</strong> Effective in high dimensions, memory efficient</li>
                    <li><strong>Disadvantages:</strong> Slow with large datasets, needs feature scaling</li>
                </ul>
                ''',
                'hyperparameters': {'kernel': 'rbf'},
                'complexity': 'High Training, Medium Prediction'
            },
            'Naive Bayes': {
                'name': 'Naive Bayes Classifier',
                'description': 'Probabilistic classifier based on Bayes theorem',
                'instruction': '''
                <h4>How Naive Bayes Works:</h4>
                <ul>
                    <li><strong>Algorithm:</strong> Based on Bayes' theorem with feature independence assumption</li>
                    <li><strong>How it works:</strong> Calculates conditional probability for each class</li>
                    <li><strong>Assumption:</strong> Features are conditionally independent given class</li>
                    <li><strong>Best for:</strong> Text classification, fast training needed</li>
                    <li><strong>Advantages:</strong> Very fast, works well with text data</li>
                    <li><strong>Disadvantages:</strong> Independence assumption often violated</li>
                </ul>
                ''',
                'hyperparameters': {},
                'complexity': 'Very Low Training, Very Fast Prediction'
            },
            'Logistic Regression': {
                'name': 'Logistic Regression',
                'description': 'Linear model for binary and multi-class classification',
                'instruction': '''
                <h4>How Logistic Regression Works:</h4>
                <ul>
                    <li><strong>Algorithm:</strong> Linear model using sigmoid function</li>
                    <li><strong>How it works:</strong> Fits a linear boundary with sigmoid activation</li>
                    <li><strong>Probability output:</strong> Outputs probability for each class</li>
                    <li><strong>Best for:</strong> Linear relationships, interpretable models</li>
                    <li><strong>Advantages:</strong> Fast, interpretable, probabilistic output</li>
                    <li><strong>Disadvantages:</strong> Assumes linear relationship, may underfit</li>
                </ul>
                ''',
                'hyperparameters': {'max_iter': 1000},
                'complexity': 'Low Training, Fast Prediction'
            }
        }
        return models

    def get_model_info(self, model_name):
        """Get detailed information about a specific model"""
        models = self.get_available_models()
        return models.get(model_name, {})

    # ==================== Visualization Helper Methods ====================

    def _create_bar_chart(self, data, title, xlabel, ylabel):
        """Create bar chart"""
        try:
            if data is None or len(data) == 0:
                return ""
            fig, ax = plt.subplots(figsize=(8, 5))
            data.plot(kind='bar', ax=ax, color='steelblue')
            ax.set_title(title, fontsize=14, fontweight='bold')
            ax.set_xlabel(xlabel, fontsize=12)
            ax.set_ylabel(ylabel, fontsize=12)
            plt.tight_layout()
            return self._fig_to_base64(fig)
        except Exception as e:
            print(f"[CHART ERROR] Failed to create bar chart: {e}")
            return ""

    def _create_histogram(self, data, title, xlabel, ylabel):
        """Create histogram"""
        try:
            if data is None or len(data) == 0:
                return ""
            fig, ax = plt.subplots(figsize=(8, 5))
            ax.hist(data.dropna(), bins=30, color='steelblue', edgecolor='black', alpha=0.7)
            ax.set_title(title, fontsize=14, fontweight='bold')
            ax.set_xlabel(xlabel, fontsize=12)
            ax.set_ylabel(ylabel, fontsize=12)
            plt.tight_layout()
            return self._fig_to_base64(fig)
        except Exception as e:
            print(f"[HISTOGRAM ERROR] Failed to create histogram: {e}")
            return ""

    def _create_heatmap(self, data, title, cmap):
        """Create heatmap"""
        try:
            if data is None or data.empty:
                return ""
            fig, ax = plt.subplots(figsize=(10, 8))
            sns.heatmap(data, annot=True, fmt='.2f', cmap=cmap, ax=ax, cbar_kws={'label': 'Correlation'})
            ax.set_title(title, fontsize=14, fontweight='bold')
            plt.tight_layout()
            return self._fig_to_base64(fig)
        except Exception as e:
            print(f"[HEATMAP ERROR] Failed to create heatmap: {e}")
            return ""

    def _create_confusion_matrix_plot(self, cm):
        """Create confusion matrix visualization"""
        try:
            if cm is None or cm.size == 0:
                return ""
            fig, ax = plt.subplots(figsize=(8, 6))
            sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', ax=ax, cbar_kws={'label': 'Count'})
            ax.set_title('Confusion Matrix', fontsize=14, fontweight='bold')
            ax.set_xlabel('Predicted Label', fontsize=12)
            ax.set_ylabel('True Label', fontsize=12)
            plt.tight_layout()
            return self._fig_to_base64(fig)
        except Exception as e:
            print(f"[CONFUSION MATRIX ERROR] Failed to create confusion matrix: {e}")
            return ""

    def _create_metrics_bar_chart(self, y_true, y_pred):
        """Create performance metrics bar chart"""
        try:
            accuracy = accuracy_score(y_true, y_pred)
            precision = precision_score(y_true, y_pred, average='weighted', zero_division=0)
            recall = recall_score(y_true, y_pred, average='weighted', zero_division=0)
            f1 = f1_score(y_true, y_pred, average='weighted', zero_division=0)

            metrics = {'Accuracy': accuracy, 'Precision': precision, 'Recall': recall, 'F1-Score': f1}

            fig, ax = plt.subplots(figsize=(8, 5))
            bars = ax.bar(metrics.keys(), metrics.values(), color=['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728'])
            ax.set_title('Model Performance Metrics', fontsize=14, fontweight='bold')
            ax.set_ylabel('Score', fontsize=12)
            ax.set_ylim([0, 1])

            # Add value labels on bars
            for bar in bars:
                height = bar.get_height()
                ax.text(bar.get_x() + bar.get_width()/2., height,
                       f'{height:.3f}', ha='center', va='bottom', fontsize=10, fontweight='bold')

            plt.xticks(rotation=45)
            plt.tight_layout()
            return self._fig_to_base64(fig)
        except Exception as e:
            print(f"[METRICS CHART ERROR] Failed to create metrics chart: {e}")
            return ""

        return self._fig_to_base64(fig)

    def _create_predictions_comparison(self, y_true, y_pred):
        """Create predictions vs actual comparison"""
        try:
            fig, ax = plt.subplots(figsize=(10, 5))

            x = np.arange(min(100, len(y_true)))  # Show first 100 samples
            width = 0.35

            bars1 = ax.bar(x - width/2, y_true[:len(x)], width, label='Actual', alpha=0.8, color='steelblue')
            bars2 = ax.bar(x + width/2, y_pred[:len(x)], width, label='Predicted', alpha=0.8, color='coral')

            ax.set_title('Predictions vs Actual (First 100 Samples)', fontsize=14, fontweight='bold')
            ax.set_xlabel('Sample Index', fontsize=12)
            ax.set_ylabel('Class Label', fontsize=12)
            ax.legend()
            ax.grid(axis='y', alpha=0.3)

            plt.tight_layout()

            return self._fig_to_base64(fig)
        except Exception as e:
            print(f"[PREDICTIONS COMPARISON ERROR] Failed to create predictions comparison chart: {e}")
            return ""

    @staticmethod
    def _fig_to_base64(fig):
        """Convert matplotlib figure to base64 string"""
        try:
            buffer = io.BytesIO()
            fig.savefig(buffer, format='png', dpi=100, bbox_inches='tight')
            buffer.seek(0)
            image_base64 = base64.b64encode(buffer.read()).decode()
            plt.close(fig)
            return f"data:image/png;base64,{image_base64}"
        except Exception as e:
            print(f"[BASE64 ERROR] Failed to convert figure to base64: {e}")
            plt.close(fig)
            # Return a placeholder or empty string
            return ""
