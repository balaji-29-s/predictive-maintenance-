# 🔧 Laptop Remaining Useful Life (RUL) Prediction System

An advanced AI-powered predictive maintenance platform that accurately predicts laptop remaining useful life using machine learning with **95.4% accuracy (R² score)**. Features real-time sensor data analysis, modern web interface, and production-ready ML pipeline.

## ✨ Key Highlights

- **High Accuracy ML**: 95.4% R² score using ensemble Random Forest and XGBoost models
- **Fast Training**: Complete model training in just 5 seconds
- **Advanced Feature Engineering**: 40+ engineered features including polynomial and interaction terms
- **Modern Web Interface**: React.js with TailwindCSS and real-time data visualization
- **Production Ready**: Optimized backend with FastAPI, comprehensive testing, and Docker support
- **Realistic Dataset**: 10,000+ samples with proper sensor correlations (health_index correlation: 0.982)
- **ESP32 Integration**: Ready for real hardware sensor data collection

## 🏗️ Project Structure

```
Predictive-Maintenance/
├── backend/
│   ├── app_kiro.py                    # Production FastAPI server
│   ├── start.py                       # Backend startup script
│   ├── utils/
│   │   └── fast_rul_engine.py        # High-accuracy ML engine (95.4% R²)
│   ├── requirements.txt               # Python dependencies
│   └── Dockerfile                     # Backend containerization
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AdvancedPredictionResult.js  # Modern prediction UI
│   │   │   ├── DataVisualization.js         # Real-time charts
│   │   │   ├── FileUpload.js                # CSV upload component
│   │   │   └── Navbar.js                    # Navigation
│   │   ├── pages/
│   │   │   ├── HomePage.js                  # Landing page
│   │   │   ├── UploadPage.js                # Data upload interface
│   │   │   └── AboutPage.js                 # Project info
│   │   └── utils/api.js                     # API integration
│   ├── package.json                   # Node dependencies
│   └── Dockerfile                     # Frontend containerization
├── dataset/
│   └── laptop_sensor_predictive_maintenance.csv  # 10,000+ realistic samples
├── esp32/
│   └── sensor_logger.py              # ESP32 sensor collection script
├── notebooks/
│   └── eda_analysis.ipynb            # Data analysis and insights
├── generate_realistic_dataset.py     # Dataset generation script
├── test_fast_system.py               # System performance testing
├── start_fast_backend.bat            # Quick backend launcher
├── quick_setup.bat                   # One-click setup script
├── docker-compose.yml                # Full stack deployment
├── API_Documentation.md              # Complete API reference
├── SETUP_INSTRUCTIONS.md             # Detailed setup guide
├── TESTING_GUIDE.md                  # Testing procedures
└── FINAL_SUMMARY.md                  # Complete project documentation
```

## 🚀 Quick Start

### Prerequisites
- **Python 3.8+** (with pip)
- **Node.js 16+** (with npm)
- **Git** (for cloning)

### Option 1: Automated Setup (Windows)
```bash
# Clone the repository
git clone https://github.com/balaji-29-s/predictive-maintenance-.git
cd predictive-maintenance-

# Run one-click setup
quick_setup.bat
```

### Option 2: Manual Setup

#### Backend Setup
```bash
cd Predictive-Maintenance/backend
pip install -r requirements.txt

# Start backend server
python start.py
# Or use: python app_kiro.py
```

#### Frontend Setup
```bash
cd Predictive-Maintenance/frontend
npm install

# Start development server
npm start
```

### Option 3: Docker Deployment
```bash
cd Predictive-Maintenance
docker-compose up -d
```

### 🌐 Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

## 📊 Usage Guide

### 1. Train the Model (First Time)
```bash
# Backend auto-trains on startup, or manually trigger:
curl -X POST http://localhost:8000/train
```

### 2. Upload Sensor Data
- Navigate to http://localhost:3000
- Click "Upload CSV" or drag-and-drop your sensor data file
- Use provided test files: `test_healthy_laptop.csv`, `test_warning_laptop.csv`, `test_critical_laptop.csv`

### 3. View Predictions
- **RUL Prediction**: Remaining useful life in hours
- **Health Status**: Color-coded indicators (Healthy/Warning/Critical)
- **Confidence Score**: Prediction reliability percentage
- **Sensor Visualizations**: Real-time charts for all sensor readings

### 4. API Integration
```python
import requests

# Upload and predict
with open('sensor_data.csv', 'rb') as f:
    response = requests.post('http://localhost:8000/predict', 
                           files={'file': f})
    prediction = response.json()
    print(f"RUL: {prediction['rul_hours']} hours")
    print(f"Health: {prediction['health_status']}")
```

## 🔧 Sensor Data Format

The system accepts CSV files with these columns:
- **Air temperature [K]**: Ambient temperature (290-310K)
- **Process temperature [K]**: Operating temperature (300-320K)
- **Rotational speed [rpm]**: Fan/disk speed (1000-3000 rpm)
- **Torque [Nm]**: Mechanical stress (10-80 Nm)
- **Tool wear [min]**: Cumulative usage time (0-250 min)

**Sample data structure:**
```csv
Air temperature [K],Process temperature [K],Rotational speed [rpm],Torque [Nm],Tool wear [min]
298.5,308.2,1500,40.5,120
299.1,309.5,1520,42.1,125
```

## 📈 Model Performance

### Accuracy Metrics
- **R² Score**: 95.4% (excellent predictive accuracy)
- **Training Time**: ~5 seconds
- **Inference Time**: <100ms per prediction
- **Dataset Size**: 10,000+ samples with realistic correlations

### ML Architecture
- **Primary Model**: Random Forest Regressor (100 estimators)
- **Secondary Model**: XGBoost Regressor (ensemble)
- **Feature Engineering**: 40+ features including:
  - Polynomial features (degree 2)
  - Interaction terms
  - Temperature differentials
  - Stress factors
  - Wear rate calculations
- **Preprocessing**: StandardScaler normalization
- **Validation**: 80/20 train-test split with cross-validation

### Key Features
- Advanced feature engineering with domain knowledge
- Ensemble learning for robust predictions
- Automatic outlier detection and handling
- Real-time model performance monitoring

## 🐳 Docker Deployment

### Build and Run
```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Services
- **Backend**: Port 8000 (FastAPI + ML Engine)
- **Frontend**: Port 3000 (React App)
- **Auto-restart**: Enabled for both services

## 🧪 Testing

### Run System Tests
```bash
# Test ML engine performance
python test_fast_system.py

# Test with sample data
python -c "import requests; print(requests.get('http://localhost:8000/health').json())"
```

### Test Files Included
- `test_healthy_laptop.csv` - Healthy system (RUL: 180-200 hours)
- `test_warning_laptop.csv` - Warning state (RUL: 80-120 hours)
- `test_critical_laptop.csv` - Critical state (RUL: 0-50 hours)

See `TESTING_GUIDE.md` for comprehensive testing procedures.

## 📚 Documentation

- **API_Documentation.md** - Complete API reference with examples
- **SETUP_INSTRUCTIONS.md** - Detailed installation guide
- **TESTING_GUIDE.md** - Testing procedures and validation
- **FINAL_SUMMARY.md** - Project overview and achievements

## 🛠️ Technology Stack

### Backend
- **Framework**: FastAPI (async Python web framework)
- **ML Libraries**: scikit-learn, XGBoost, pandas, numpy
- **API**: RESTful with automatic OpenAPI documentation
- **Performance**: Optimized for production with caching

### Frontend
- **Framework**: React.js 18
- **Styling**: TailwindCSS
- **Charts**: Recharts for data visualization
- **State Management**: React Hooks
- **HTTP Client**: Axios

### DevOps
- **Containerization**: Docker & Docker Compose
- **Version Control**: Git
- **Testing**: Python unittest, system integration tests

## 🎯 Use Cases

1. **Laptop Fleet Management**: Monitor enterprise laptop health
2. **Predictive Maintenance**: Schedule repairs before failures
3. **Warranty Optimization**: Predict device lifespan for warranty planning
4. **IoT Integration**: Connect ESP32 sensors for real-time monitoring
5. **Research & Development**: Analyze hardware degradation patterns

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## 👨‍💻 Author

**Balaji S**
- GitHub: [@balaji-29-s](https://github.com/balaji-29-s)

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with modern ML best practices
- Optimized for production deployment
- Comprehensive testing and documentation
- Real-world sensor data simulation

---

**⭐ Star this repository if you find it helpful!**
