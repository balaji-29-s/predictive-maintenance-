@echo off
echo ========================================
echo Restarting Kiro's Fast RUL Backend
echo ========================================

echo Stopping any existing backend processes...
taskkill /F /FI "WINDOWTITLE eq *app_kiro.py*" 2>nul
taskkill /F /FI "WINDOWTITLE eq *uvicorn*" 2>nul
timeout /t 2 /nobreak >nul

echo Starting new backend...
cd backend
start "Kiro Backend" python app_kiro.py

echo.
echo ========================================
echo Backend is starting...
echo Wait 10 seconds for it to initialize
echo Then test at: http://localhost:8000
echo ========================================
timeout /t 10

echo Testing backend...
curl http://localhost:8000/

pause