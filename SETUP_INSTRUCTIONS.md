# 🚀 Quick Setup Instructions

## Option 1: Automated Setup (Recommended)

1. **Run the quick setup script:**
```cmd
cd Predictive-Maintenance
quick_setup.bat
```

2. **Start the backend:**
```cmd
start_backend.bat
```

3. **Start the frontend (new terminal):**
```cmd
start_frontend.bat
```

## Option 2: Manual Setup

### Step 1: Backend Setup

```cmd
cd Predictive-Maintenance\backend
pip install --upgrade pip
pip install -r requirements_minimal.txt
```

If you get errors, try installing packages individually:
```cmd
pip install fastapi uvicorn pandas numpy scikit-learn joblib python-multipart pydantic
```

### Step 2: Frontend Setup

```cmd
cd ..\frontend
npm install
```

### Step 3: Start the Applications

**Terminal 1 - Backend:**
```cmd
cd backend
python app_simple.py
```

**Terminal 2 - Frontend:**
```cmd
cd frontend
npm start
```

## 🌐 Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8000
- **API Docs:** http://localhost:8000/docs

## 📊 Test with Sample Data

1. Go to http://localhost:3000
2. Click "Upload Data"
3. Upload the file: `dataset\laptop_sensor_predictive_maintenance.csv`
4. Click "Predict Lifetime"
5. View the results and visualizations!

## 🔧 Troubleshooting

### Backend Issues

**Problem:** `ModuleNotFoundError: No module named 'xgboost'`
**Solution:** Use the simplified version:
```cmd
cd backend
python app_simple.py
```

**Problem:** `python-cors` not found
**Solution:** This has been fixed in `requirements_minimal.txt`

**Problem:** Dependencies won't install
**Solution:** Try installing one by one:
```cmd
pip install fastapi
pip install uvicorn
pip install pandas
pip install numpy
pip install scikit-learn
pip install joblib
pip install python-multipart
pip install pydantic
```

### Frontend Issues

**Problem:** `npm install` fails
**Solution:** Clear cache and retry:
```cmd
npm cache clean --force
npm install
```

**Problem:** Port 3000 already in use
**Solution:** Kill the process or use a different port:
```cmd
npx kill-port 3000
npm start
```

### General Issues

**Problem:** CORS errors
**Solution:** Make sure both frontend (port 3000) and backend (port 8000) are running

**Problem:** API not responding
**Solution:** Check if backend is running on http://localhost:8000

## 🎯 What You Should See

### Backend (Terminal 1):
```
🚀 Starting Laptop RUL Prediction API...
📊 Backend will be available at: http://localhost:8000
📚 API Documentation: http://localhost:8000/docs
INFO:     Started server process [12345]
INFO:     Waiting for application startup.
✅ Model trained successfully on startup
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Frontend (Terminal 2):
```
Compiled successfully!

You can now view laptop-rul-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.1.100:3000

Note that the development build is not optimized.
To create a production build, use npm run build.
```

## 🎉 Success!

Once both are running:
1. Open http://localhost:3000 in your browser
2. You should see the Laptop RUL Predictor homepage
3. Navigate to "Upload Data" to test predictions
4. Upload the sample CSV file from the `dataset` folder

## 📁 File Structure

```
Predictive-Maintenance/
├── backend/
│   ├── app_simple.py          ← Use this if XGBoost issues
│   ├── app.py                 ← Full version with XGBoost
│   ├── requirements_minimal.txt ← Minimal dependencies
│   └── utils/
├── frontend/
│   ├── src/
│   └── package.json
├── dataset/
│   └── laptop_sensor_predictive_maintenance.csv
├── quick_setup.bat            ← Automated setup
├── start_backend.bat          ← Start backend
└── start_frontend.bat         ← Start frontend
```

## 🆘 Still Having Issues?

1. Make sure you're in the correct directory
2. Check that Python and Node.js are properly installed
3. Try the manual setup steps one by one
4. Use the simplified backend (`app_simple.py`) if XGBoost causes issues
5. Check the console for specific error messages