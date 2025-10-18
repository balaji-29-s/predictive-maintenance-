# 🧪 Testing Guide - Laptop RUL Prediction System

## 📊 Sample CSV Files for Testing

I've created several test files to demonstrate different laptop health scenarios:

### 1. **sample_test_data.csv** - Mixed Scenarios
- **Description:** Complete dataset with all equipment types (L, M, H)
- **Expected Result:** Progressive wear showing transition from healthy to critical
- **Use Case:** Comprehensive system testing

### 2. **test_healthy_laptop.csv** - Healthy Laptop
- **Description:** Low-performance laptop in excellent condition
- **Expected Result:** 
  - RUL: 80-100+ hours
  - Status: 🟢 Healthy
  - Low temperatures and wear
- **Use Case:** Baseline healthy system

### 3. **test_warning_laptop.csv** - Warning Condition
- **Description:** Medium-performance laptop showing wear signs
- **Expected Result:**
  - RUL: 30-60 hours
  - Status: 🟡 Warning
  - Elevated temperatures and moderate wear
- **Use Case:** Preventive maintenance scenario

### 4. **test_critical_laptop.csv** - Critical Condition
- **Description:** High-performance laptop near failure
- **Expected Result:**
  - RUL: 0-30 hours
  - Status: 🔴 Critical
  - High temperatures and excessive wear
- **Use Case:** Emergency replacement needed

## 🚀 How to Test

### Step 1: Access the Application
1. Open your browser
2. Go to **http://localhost:3000**
3. Click **"Upload Data"**

### Step 2: Test Each Scenario

#### Test 1: Healthy Laptop
```
File: test_healthy_laptop.csv
Expected: Green status, high RUL (80+ hours)
```

#### Test 2: Warning Laptop
```
File: test_warning_laptop.csv
Expected: Yellow status, medium RUL (30-60 hours)
```

#### Test 3: Critical Laptop
```
File: test_critical_laptop.csv
Expected: Red status, low RUL (0-30 hours)
```

#### Test 4: Mixed Data
```
File: sample_test_data.csv
Expected: Progressive degradation visualization
```

### Step 3: Verify Results

For each test, check:
- ✅ **RUL Prediction** (hours and days)
- ✅ **Health Status** (color and icon)
- ✅ **Confidence Score** (50-100%)
- ✅ **Interactive Charts** (temperature, RPM, wear trends)
- ✅ **Data Summary** (total records, averages)
- ✅ **Recommendations** (maintenance advice)

## 📈 Expected Visualization Patterns

### Healthy Laptop Charts:
- **Temperature:** Stable, low values (~25°C)
- **RPM:** Consistent, moderate speeds (1400-1500)
- **Wear:** Linear, slow progression
- **Torque:** Stable, low values (38-42 Nm)

### Warning Laptop Charts:
- **Temperature:** Rising trend (~27-32°C)
- **RPM:** Increasing speeds (1680-2110)
- **Wear:** Accelerating progression
- **Torque:** Increasing values (48-72 Nm)

### Critical Laptop Charts:
- **Temperature:** High, volatile (~32-41°C)
- **RPM:** Very high speeds (2200-3190)
- **Wear:** Steep progression
- **Torque:** High values (75-123 Nm)

## 🔍 API Testing (Optional)

You can also test the API directly:

### Using cURL:
```bash
# Test healthy laptop
curl -X POST "http://localhost:8000/predict" \
     -H "Content-Type: multipart/form-data" \
     -F "file=@test_healthy_laptop.csv"

# Test critical laptop
curl -X POST "http://localhost:8000/predict" \
     -H "Content-Type: multipart/form-data" \
     -F "file=@test_critical_laptop.csv"
```

### Using Browser:
- Go to **http://localhost:8000/docs**
- Click on **POST /predict**
- Click **"Try it out"**
- Upload any test CSV file
- Click **"Execute"**

## 📋 Test Checklist

### ✅ Frontend Tests
- [ ] Homepage loads correctly
- [ ] Navigation works (Home, Upload, About)
- [ ] File upload accepts CSV files
- [ ] File upload rejects non-CSV files
- [ ] Prediction results display properly
- [ ] Charts render correctly
- [ ] Health status colors are correct
- [ ] Recommendations appear based on status
- [ ] Reset functionality works

### ✅ Backend Tests
- [ ] API health check responds
- [ ] Model training completes
- [ ] Prediction endpoint works
- [ ] Error handling for invalid files
- [ ] CORS headers allow frontend access
- [ ] API documentation accessible

### ✅ Data Processing Tests
- [ ] CSV parsing works correctly
- [ ] Feature engineering creates new columns
- [ ] Missing data handling
- [ ] Outlier detection and handling
- [ ] Scaling and normalization

### ✅ ML Model Tests
- [ ] Model trains successfully
- [ ] Predictions are reasonable
- [ ] Confidence scores are calculated
- [ ] Health status classification works
- [ ] Model persistence (save/load)

## 🐛 Troubleshooting Test Issues

### File Upload Fails
- Check file format (must be CSV)
- Verify required columns are present
- Check file size (should be reasonable)

### Predictions Seem Wrong
- Verify data ranges are realistic
- Check for data quality issues
- Ensure model is trained

### Charts Don't Display
- Check browser console for errors
- Verify Chart.js is loaded
- Check data format in insights

### API Errors
- Ensure backend is running (port 8000)
- Check CORS configuration
- Verify file upload format

## 🎯 Success Criteria

A successful test should show:
1. **Accurate RUL predictions** based on input data quality
2. **Appropriate health status** (healthy/warning/critical)
3. **Meaningful visualizations** showing sensor trends
4. **Reasonable confidence scores** (typically 70-95%)
5. **Relevant recommendations** based on health status

## 📊 Sample Data Explanation

### Column Meanings:
- **Type:** Equipment performance level (L=Low, M=Medium, H=High)
- **Air temperature [K]:** Ambient temperature in Kelvin
- **Process temperature [K]:** Operating temperature in Kelvin
- **Rotational speed [rpm]:** Fan/motor speed
- **Torque [Nm]:** Applied mechanical torque
- **Tool wear [min]:** Cumulative operating time/wear

### Realistic Ranges:
- **Temperature:** 297-315K (24-42°C)
- **RPM:** 1200-3200 (typical laptop fan range)
- **Torque:** 35-125 Nm (varies with load)
- **Wear:** 0-120 minutes (sample timeframe)

Happy testing! 🚀