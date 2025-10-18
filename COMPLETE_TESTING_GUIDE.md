# 🧪 Complete Testing Guide - Updated Laptop RUL System

## ✅ **System Status Check**

### Current Setup:
- ✅ **Backend:** Running on http://localhost:8000 (Working Laptop RUL API)
- ✅ **Frontend:** Should be running on http://localhost:3000
- ✅ **Dataset:** Updated to real laptop sensor format
- ✅ **Test Files:** All updated with correct format

## 📊 **Updated Dataset Format**

Your system now uses **real laptop sensor data** with these columns:

```csv
timestamp,vibration_level,fan_speed_rpm,temperature_cpu,temperature_body,power_draw_watts,battery_voltage,acoustic_level_db,dust_level,humidity,usage_hours,health_index,failure_flag,remaining_life_days
```

## 🧪 **Testing Methods**

### **Method 1: Web Interface Testing (Recommended)**

1. **Open your browser** and go to: **http://localhost:3000**

2. **Navigate to Upload Page:**
   - Click "Upload Data" in the navigation

3. **Test with Sample Files:**
   - Upload `test_healthy_laptop.csv` (Expected: 🟢 Healthy, ~100+ days)
   - Upload `test_warning_laptop.csv` (Expected: 🟡 Warning, ~30-60 days)  
   - Upload `test_critical_laptop.csv` (Expected: 🔴 Critical, <30 days)

### **Method 2: API Testing**

```bash
# Test health check
curl http://localhost:8000/

# Test prediction (Windows PowerShell)
$response = Invoke-RestMethod -Uri "http://localhost:8000/predict" -Method Post -InFile "test_healthy_laptop.csv" -ContentType "multipart/form-data"
$response | ConvertTo-Json
```

### **Method 3: Python Script Testing**

```python
import requests

# Test prediction
with open("test_healthy_laptop.csv", "rb") as f:
    response = requests.post("http://localhost:8000/predict", files={"file": f})
    
if response.status_code == 200:
    result = response.json()
    print(f"RUL: {result['prediction']['remaining_useful_life']['days']} days")
    print(f"Status: {result['prediction']['health_status']['status']}")
else:
    print(f"Error: {response.text}")
```

## 📁 **Test Files Available**

### 1. **test_healthy_laptop.csv**
- **Health Index:** 0.85 (85%)
- **CPU Temp:** ~45°C (Good)
- **Expected RUL:** 100+ days
- **Expected Status:** 🟢 Healthy

### 2. **test_warning_laptop.csv**  
- **Health Index:** 0.55 (55%)
- **CPU Temp:** ~65°C (Elevated)
- **Expected RUL:** 30-60 days
- **Expected Status:** 🟡 Warning

### 3. **test_critical_laptop.csv**
- **Health Index:** 0.25 (25%)
- **CPU Temp:** ~85°C (High)
- **Expected RUL:** <30 days
- **Expected Status:** 🔴 Critical

### 4. **sample_test_data.csv**
- **Mixed Data:** Shows progression from healthy to critical
- **20 data points** showing degradation over time

## 🎯 **Expected Results**

When you upload a test file, you should see:

### **Prediction Results:**
- **RUL in days and hours**
- **Health status with color coding**
- **Confidence score**
- **Current health index**

### **Visualizations:**
- **Temperature trends** (CPU vs Body temperature)
- **Fan speed patterns**
- **Power consumption**
- **Health index over time**
- **Component health breakdown**

### **Data Summary:**
- **Total records processed**
- **Average CPU temperature**
- **Average fan speed**
- **Total usage hours**

## 🔧 **Troubleshooting**

### **If Frontend Won't Load:**
```bash
cd frontend
npm start
```

### **If Backend Has Issues:**
```bash
cd backend
python app_working.py
```

### **If API Returns Errors:**
1. Check file format matches the required columns
2. Ensure file is valid CSV
3. Check backend logs for detailed errors

### **Common Issues:**
- **CORS Errors:** Backend and frontend must both be running
- **File Format:** Must include `health_index` and `temperature_cpu` columns
- **Port Conflicts:** Ensure ports 3000 and 8000 are available

## 🚀 **Quick Test Commands**

```bash
# Navigate to project directory
cd Predictive-Maintenance

# Test API health
python -c "import requests; print(requests.get('http://localhost:8000/').json())"

# Test with healthy laptop data
python debug_test.py

# Start frontend if not running
cd frontend && npm start

# Start backend if not running  
cd backend && python app_working.py
```

## 📈 **What Success Looks Like**

✅ **Successful Test Results:**
- API returns 200 status code
- RUL prediction in days (realistic values)
- Health status matches data quality
- Interactive charts display properly
- All visualizations load correctly

✅ **Healthy Laptop Results:**
- RUL: 100+ days
- Status: 🟢 Healthy  
- CPU Temp: <50°C
- Health Index: >0.8

✅ **Warning Laptop Results:**
- RUL: 30-90 days
- Status: 🟡 Warning
- CPU Temp: 50-70°C  
- Health Index: 0.4-0.8

✅ **Critical Laptop Results:**
- RUL: <30 days
- Status: 🔴 Critical
- CPU Temp: >70°C
- Health Index: <0.4

## 🎉 **Ready to Use!**

Your Laptop RUL Prediction System is now fully updated and ready to process real laptop sensor data! The system can predict remaining useful life based on actual hardware metrics like CPU temperature, fan speed, power consumption, and environmental factors.

**Next Steps:**
1. Test with the provided sample files
2. Collect real data from your laptop using the ESP32 system
3. Upload your own sensor data for analysis
4. Monitor your laptop's health over time!