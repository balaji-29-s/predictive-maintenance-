# Laptop Remaining Useful Life (RUL) Prediction System

A complete web-based AI platform that predicts the Remaining Useful Life (RUL) of laptops using ESP32 sensor data.

## 🎯 Features

- **ESP32 Data Collection**: Simulated sensor data collection from temperature, vibration, fan RPM, and battery sensors
- **Web Interface**: Modern React.js frontend with TailwindCSS for data upload and visualization
- **ML Prediction**: Advanced machine learning models (Random Forest, XGBoost) for RUL prediction
- **Real-time Visualization**: Interactive charts and health status indicators
- **RESTful API**: FastAPI backend with comprehensive endpoints

## 🏗️ Project Structure

```
Predictive-Maintenance/
├── frontend/                 # React.js web application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Main application pages
│   │   └── utils/          # Utility functions
│   ├── public/             # Static assets
│   └── package.json        # Dependencies
├── backend/                 # FastAPI server
│   ├── app.py              # Main application
│   ├── models/             # ML model files
│   ├── utils/              # Helper functions
│   └── requirements.txt    # Python dependencies
├── dataset/                # Sample data
│   └── laptop_sensor_predictive_maintenance.csv
├── esp32/                  # ESP32 code examples
│   └── sensor_logger.py    # MicroPython sensor logging
├── notebooks/              # Jupyter notebooks for EDA
│   └── eda_analysis.ipynb  # Exploratory Data Analysis
└── docker-compose.yml      # Docker deployment
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- Python 3.8+
- pip or conda

### 1. Backend Setup
```bash
cd backend
pip install -r requirements.txt
python app.py
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm start
```

### 3. Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

## 📊 Usage

1. **Upload CSV Data**: Use the web interface to upload ESP32 sensor data
2. **View Visualizations**: Analyze sensor trends and patterns
3. **Get RUL Prediction**: Click "Predict Lifetime" to get remaining useful life estimation
4. **Monitor Health Status**: View color-coded health indicators

## 🔧 ESP32 Integration

The system accepts CSV data with the following columns:
- Air temperature [K]
- Process temperature [K] 
- Rotational speed [rpm]
- Torque [Nm]
- Tool wear [min]

## 📈 Model Performance

- **Algorithm**: Random Forest Regressor with XGBoost ensemble
- **Accuracy**: R² Score > 0.85
- **Features**: Temperature differentials, wear rates, stress factors

## 🐳 Docker Deployment

```bash
docker-compose up -d
```

## 📝 License

MIT License - See LICENSE file for details