# Visual Guide - What You'll See on the Screen

## Dashboard System - Screen-by-Screen Walkthrough

---

## 🔷 INITIAL LOAD - Application Opens

```
╔══════════════════════════════════════════════════════════════════════════════╗
║  🤖 ML CLASSIFICATION PLATFORM                                               ║
║  Interactive Machine Learning Model Training & Evaluation                    ║
╚══════════════════════════════════════════════════════════════════════════════╝

┌──────────────────────────────────────────────────────────────────────────────┐
│                    📊 STEP PROGRESS INDICATOR 📊                            │
│                                                                              │
│                   🔵 UPLOAD                                                 │
│                    (ACTIVE)                                                 │
│                      ⭕                                                      │
│                       │                                                      │
│                       │  ─────────────────────                              │
│                       │                                                      │
│                      ⭕ ANALYZE              ⭕ MODEL           ⭕ RESULTS   │
│                   (PENDING)            (PENDING)          (PENDING)        │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│ 📁 STEP 1: Upload Dataset                                                    │
│ Select a CSV or Excel file to begin                                          │
│                                                                              │
│ ┌────────────────────────────────────────────────────────────────────┐     │
│ │                                                                    │     │
│ │                         📤                                         │     │
│ │  Drag & drop your file here or click to browse                    │     │
│ │  Supported formats: CSV, Excel (.xlsx, .xls)                      │     │
│ │                                                                    │     │
│ └────────────────────────────────────────────────────────────────────┘     │
│                                                                              │
│ [UPLOAD FILE] (Disabled until file selected)                               │
│                                                                              │
│ Status: Ready to upload                                                     │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔷 AFTER FILE SELECTION

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 📁 STEP 1: Upload Dataset                                                    │
│ Select a CSV or Excel file to begin                                          │
│                                                                              │
│ ┌────────────────────────────────────────────────────────────────────┐     │
│ │                                                                    │     │
│ │                         ✓                                         │     │
│ │  sample_iris_dataset.csv                                          │     │
│ │  0.00 MB                                                           │     │
│ │                                                                    │     │
│ └────────────────────────────────────────────────────────────────────┘     │
│                                                                              │
│ [🟢 UPLOAD FILE] (Now enabled & ready to click)                            │
│                                                                              │
│ Status: File selected - ready to upload                                    │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔷 UPLOADING FILE (In Progress)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ Status: ℹ️ Uploading and analyzing file...                                 │
│                                                                              │
│       ╱────╲                                                                │
│      │ ⟳  │  Processing...                                                 │
│       ╲────╱                                                                │
│                                                                              │
│ (Loading spinner shown in center of screen)                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔷 STEP 2 - DATA ANALYSIS (Auto-displayed after upload)

```
╔══════════════════════════════════════════════════════════════════════════════╗
║  PROGRESS: 🟢 UPLOAD  ───── 🔵 ANALYZE  ───── ⚪ MODEL  ───── ⚪ RESULTS    ║
╚══════════════════════════════════════════════════════════════════════════════╝

✅ File uploaded and analyzed successfully!

┌──────────────────────────────────────────────────────────────────────────────┐
│ 📊 STEP 2: Data Analysis                                                    │
│ Review your dataset information                                             │
│                                                                              │
│ 📈 DATASET OVERVIEW:                                                        │
│                                                                              │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐               │
│  │ 📋 Total Rows  │ │ 📊 Columns     │ │ 🔢 Numerical   │               │
│  │     150        │ │      5         │ │       4        │               │
│  └────────────────┘ └────────────────┘ └────────────────┘               │
│                                                                              │
│  ┌────────────────┐ ┌──────────────────────────────────────────┐          │
│  │ 🏷️ Categorical │ │ 🗂️ Dataset Columns                      │          │
│  │       1        │ │ sepal_length, sepal_width, petal_length │          │
│  └────────────────┘ │ petal_width, species                    │          │
│                      └──────────────────────────────────────────┘          │
│                                                                              │
│ 📈 DATA VISUALIZATIONS:                                                    │
│                                                                              │
│  ┌──────────────────────┐  ┌──────────────────────┐                      │
│  │ Target Distribution  │  │ Feature Distribution │                      │
│  │                      │  │                      │                      │
│  │    [CHART 1]         │  │    [CHART 2]         │                      │
│  │                      │  │                      │                      │
│  └──────────────────────┘  └──────────────────────┘                      │
│                                                                              │
│  ┌──────────────────────┐  ┌──────────────────────┐                      │
│  │ Feature Distribution │  │ Feature Distribution │                      │
│  │ (sepal_width)        │  │ (petal_length)       │                      │
│  │                      │  │                      │                      │
│  │    [CHART 3]         │  │    [CHART 4]         │                      │
│  │                      │  │                      │                      │
│  └──────────────────────┘  └──────────────────────┘                      │
│                                                                              │
│  ┌──────────────────────────────────────────────────┐                    │
│  │      Correlation Heatmap                         │                    │
│  │                                                  │                    │
│  │           [CHART 5]                              │                    │
│  │                                                  │                    │
│  └──────────────────────────────────────────────────┘                    │
│                                                                              │
│ [⬅️ BACK]  [NEXT: MODEL SELECTION ➡️]                                     │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔷 STEP 3 - MODEL SELECTION

```
╔══════════════════════════════════════════════════════════════════════════════╗
║  PROGRESS: 🟢 UPLOAD  ───── 🟢 ANALYZE  ───── 🔵 MODEL  ───── ⚪ RESULTS   ║
╚══════════════════════════════════════════════════════════════════════════════╝

┌──────────────────────────────────────────────────────────────────────────────┐
│ 🤖 STEP 3: Select Classification Model                                     │
│ Choose a machine learning model for your dataset                           │
│                                                                              │
│ 🎯 AVAILABLE MODELS:                                                       │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ ✓                                                                   │   │
│  │ 🧠 KNN (K-Nearest Neighbors)           [SELECTED - Blue Highlight] │   │
│  │ Instance-based learning algorithm. Finds k nearest neighbors.       │   │
│  │ Complexity: Low                                                    │   │
│  │                              ┌─────────────────────────────────┐   │   │
│  │    [Click to select]          │ 🧪 Model Information:            │   │   │
│  │                               │ • Instance-based learning        │   │   │
│  │ ┌──────────────────────────┐  │ • Finds neighbors & predicts    │   │   │
│  │ │ Decision Tree            │  │ • Good for non-linear patterns  │   │   │
│  │ │ Tree-based model         │  │ • Sensitive to feature scaling  │   │   │
│  │ │ Complexity: Medium       │  └─────────────────────────────────┘   │   │
│  │ └──────────────────────────┘                                        │   │
│  │                                                                      │   │
│  │ ┌──────────────────────────┐  ┌──────────────────────────┐         │   │
│  │ │ Random Forest            │  │ SVM                      │         │   │
│  │ │ Ensemble method          │  │ Support Vector Machine   │         │   │
│  │ │ Complexity: High         │  │ Complexity: High         │         │   │
│  │ └──────────────────────────┘  └──────────────────────────┘         │   │
│  │                                                                      │   │
│  │ ┌──────────────────────────┐  ┌──────────────────────────┐         │   │
│  │ │ Naive Bayes              │  │ Logistic Regression      │         │   │
│  │ │ Probabilistic model      │  │ Linear classifier        │         │   │
│  │ │ Complexity: Low          │  │ Complexity: Low          │         │   │
│  │ └──────────────────────────┘  └──────────────────────────┘         │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│ ⚙️ TRAINING PARAMETERS:                                                    │
│                                                                              │
│  Test Set Size: ▢▢▢▢▢▢□□□□ [20%]  ← Adjust slider                      │
│  (Split: 80% training, 20% validation)                                    │
│                                                                              │
│ [⬅️ BACK]  [🚀 TRAIN MODEL]                                               │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔷 STEP 4 - TRAINING IN PROGRESS

```
╔══════════════════════════════════════════════════════════════════════════════╗
║  PROGRESS: 🟢 UPLOAD  ───── 🟢 ANALYZE  ───── 🟢 MODEL  ───── 🔵 RESULTS  ║
╚══════════════════════════════════════════════════════════════════════════════╝

┌──────────────────────────────────────────────────────────────────────────────┐
│ 🏋️ Training in Progress...                                                 │
│                                                                              │
│ ███████████████░░░░░░░░░░░░░░░░░░░░ 45%                                     │
│                                                                              │
│ Loading spinner rotating...                                                 │
│                                                                              │
│ ℹ️ Status: Training model...                                               │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔶 STEP 4 - TRAINING RESULTS (Complete)

```
╔══════════════════════════════════════════════════════════════════════════════╗
║  PROGRESS: 🟢 UPLOAD  ───── 🟢 ANALYZE  ───── 🟢 MODEL  ───── 🟢 RESULTS  ║
╚══════════════════════════════════════════════════════════════════════════════╝

✅ Model trained successfully!

┌──────────────────────────────────────────────────────────────────────────────┐
│ 🎯 STEP 4: Model Training & Evaluation                                      │
│ View training results and model performance                                 │
│                                                                              │
│ 📋 TRAINING INFO:                                                           │
│                                                                              │
│  ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐           │
│  │ 🤖 Model         │ │ 📚 Training      │ │ 🧪 Test Samples  │           │
│  │ KNN              │ │ Samples: 120     │ │ 30               │           │
│  └──────────────────┘ └──────────────────┘ └──────────────────┘           │
│                                                                              │
│  ┌──────────────────┐ ┌──────────────────┐                                │
│  │ 🎛️ Features      │ │ 📊 Classes       │                                │
│  │ 4                │ │ 3                │                                │
│  └──────────────────┘ └──────────────────┘                                │
│                                                                              │
│ 📊 PERFORMANCE METRICS:                                                     │
│                                                                              │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐    │
│  │ 🎯 Accuracy  │ │ ✓ Precision  │ │ 🔍 Recall    │ │ ⭐ F1-Score  │    │
│  │   0.9000     │ │   0.9000     │ │   0.9000     │ │   0.9000     │    │
│  └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘    │
│                                                                              │
│ 📊 RESULT VISUALIZATIONS:                                                   │
│                                                                              │
│  ┌──────────────────────┐  ┌──────────────────────┐                      │
│  │ Confusion Matrix     │  │ Model Performance    │                      │
│  │                      │  │ Metrics              │                      │
│  │    [CHART 1]         │  │                      │                      │
│  │                      │  │    [CHART 2]         │                      │
│  │                      │  │                      │                      │
│  └──────────────────────┘  └──────────────────────┘                      │
│                                                                              │
│  ┌──────────────────────────────────────────────┐                        │
│  │ Predictions vs Actual                        │                        │
│  │                                              │                        │
│  │          [CHART 3]                           │                        │
│  │                                              │                        │
│  └──────────────────────────────────────────────┘                        │
│                                                                              │
│ [⬅️ BACK]  [📥 DOWNLOAD REPORT]  [🔄 NEW ANALYSIS]                       │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 🎨 Status Message Examples

### ✅ Success Message
```
┌────────────────────────────────────────────→ Green background
│ ✓ File uploaded and analyzed successfully!
└────────────────────────────────────────────
```

### ❌ Error Message
```
┌────────────────────────────────────────────→ Red background
│ ✗ Invalid file type. Please upload CSV or Excel file.
└────────────────────────────────────────────
```

### ℹ️ Info Message
```
┌────────────────────────────────────────────→ Blue background
│ ℹ Uploading and analyzing file...
└────────────────────────────────────────────
```

---

## 🖱️ Interactive Elements

### Progress Indicator Clicks
```
Click on completed step circle → Navigate back to that step
Click on current step circle → No effect (already there)
Click on future step circle → No effect (not available yet)
```

### Model Selection
```
Click any model card → Selected (highlighted in blue)
              ↓
Shows model information → Details panel updates
              ↓
Ready to train
```

### Parameter Adjustment
```
Drag test size slider ← → Updates percentage display
5% ←→ 50% range
Default: 20%
```

---

## 📱 Mobile View

### Responsive Layout
```
DESKTOP (Full Width):
[Progress Bar with 4 steps in row]

TABLET (Medium):
[Progress Bar wraps to 2 per row]

MOBILE (Stacked):
[Progress Bar stacks vertically]
Swipe to see full content
```

---

## 🎬 Animation Effects

### Active Step Pulse
```
🔵 ─── Pulse effect (scales up/down)
     └─ Repeats every 1 second
     └─ Indicates current step
```

### Page Transition
```
Fade in new section
└─ Slide up from 20px below
└─ Smooth 0.5s animation
```

### Loading Spinner
```
┌─────┐
│ ⟳   │ Rotates continuously
│     │ 360° every 1 second
└─────┘
```

---

## 🔐 Navigation Flow

```
START
  │
  ├─→ [SELECT FILE]
  │      │
  │      ├─→ [UPLOAD] ──→ 🟢 STEP 1 COMPLETE
  │      │                 │
  │      │                 ├─ AUTO → STEP 2 ACTIVE
  │      │                 │
  │      └─ ERROR ────→ [RETRY]
  │
  ├─→ STEP 2 DISPLAY (AUTO)
  │      │
  │      ├─ [REVIEW DATA]
  │      │
  │      ├─→ [CLICK NEXT] ──→ 🟢 STEP 2 COMPLETE
  │      │                     │
  │      │                     └─ AUTO → STEP 3 ACTIVE
  │      │
  │      └─→ [CLICK BACK] → Go back to STEP 1
  │
  ├─→ STEP 3 DISPLAY
  │      │
  │      ├─ [SELECT MODEL]
  │      │
  │      ├─ [ADJUST PARAMS]
  │      │
  │      ├─→ [CLICK TRAIN] ──→ 🟢 STEP 3 COMPLETE
  │      │                      │
  │      │                      ├─ AUTO → STEP 4 ACTIVE
  │      │                      │
  │      └─ [TRAINING...] ───→ Processing
  │
  ├─→ STEP 4 DISPLAY (AUTO)
  │      │
  │      ├─ [VIEW METRICS]
  │      │
  │      ├─ [VIEW VISUALIZATIONS]
  │      │
  │      ├─→ [DOWNLOAD] → Export results
  │      │
  │      ├─→ [NEW ANALYSIS] → Go back to STEP 1
  │      │
  │      └─→ [BACK] → Review STEP 3
  │
  └─→ END
```

---

## ⏱️ Approximate Timings

```
Page Load:           <1 second   (Dashboard visible)
File Upload:         1-2 seconds (Upload in progress)
Data Analysis:       2-3 seconds (Auto-display)
Model Training:      3-5 seconds (Progress bar shows)
Total Workflow:      10-15 seconds (Complete cycle)
```

---

## 📍 Key Screen Elements Summary

| Element | Location | When Visible | Interaction |
|---------|----------|--------------|-------------|
| Progress Bar | Top | Always | Indicators update |
| Step Section | Center | One at a time | Slide animation |
| Status Message | Below section | When needed | Colored background |
| Visualization | In section | After generation | Responsive image |
| Navigation Button | Bottom | When applicable | Click to proceed |
| Loading Spinner | Center screen | During processing | Rotating animation |
| Error Message | Below action | If error occurs | Red warning |

---

End of Visual Walkthrough
