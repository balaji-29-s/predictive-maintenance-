@echo off
echo ========================================
echo  Starting Laptop RUL Prediction Backend
echo ========================================
echo.
echo Backend will be available at: http://localhost:8000
echo API Documentation: http://localhost:8000/docs
echo.
cd backend
python app_simple.py
pause