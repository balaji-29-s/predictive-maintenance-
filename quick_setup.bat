@echo off
echo ========================================
echo  Laptop RUL Predictor - Quick Setup
echo ========================================

echo.
echo [1/4] Setting up Backend...
cd backend
python -m pip install --upgrade pip
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo ERROR: Failed to install Python dependencies
    pause
    exit /b 1
)
echo ✅ Backend dependencies installed!

echo.
echo [2/4] Setting up Frontend...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install Node.js dependencies
    pause
    exit /b 1
)
echo ✅ Frontend dependencies installed!

echo.
echo [3/4] Creating startup scripts...
cd ..

echo @echo off > start_backend.bat
echo echo Starting Backend Server... >> start_backend.bat
echo cd backend >> start_backend.bat
echo python app.py >> start_backend.bat
echo pause >> start_backend.bat

echo @echo off > start_frontend.bat
echo echo Starting Frontend Server... >> start_frontend.bat
echo cd frontend >> start_frontend.bat
echo npm start >> start_frontend.bat
echo pause >> start_frontend.bat

echo ✅ Startup scripts created!

echo.
echo [4/4] Setup Complete!
echo ========================================
echo  🎉 Installation Successful!
echo ========================================
echo.
echo Next steps:
echo 1. Run 'start_backend.bat' to start the API server
echo 2. Run 'start_frontend.bat' to start the web interface
echo 3. Open http://localhost:3000 in your browser
echo.
echo Sample data: dataset\laptop_sensor_predictive_maintenance.csv
echo.
pause