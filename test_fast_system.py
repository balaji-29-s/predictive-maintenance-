#!/usr/bin/env python3
"""
🧪 Test Fast RUL System
"""

import requests
import json
import time

def test_fast_system():
    """Test the fast RUL system"""
    base_url = "http://localhost:8000"
    
    print("🚀 Testing Kiro's Fast RUL System")
    print("=" * 50)
    
    # Test 1: Health check
    print("\n1️⃣ Testing system health...")
    try:
        response = requests.get(f"{base_url}/", timeout=10)
        if response.status_code == 200:
            result = response.json()
            print(f"✅ System Status: {result['status']}")
            print(f"📊 Model Trained: {result.get('model_trained', False)}")
            print(f"🎯 Version: {result['version']}")
            print(f"⚡ Training Time: {result.get('training_time', 'N/A')}")
        else:
            print(f"❌ Health check failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Health check error: {e}")
        return False
    
    # Test 2: Train the model (fast)
    print("\n2️⃣ Training fast model...")
    start_time = time.time()
    try:
        with open("dataset/laptop_sensor_predictive_maintenance.csv", "rb") as f:
            files = {"file": f}
            response = requests.post(f"{base_url}/train", files=files, timeout=300)  # 5 min timeout
        
        training_time = time.time() - start_time
        
        if response.status_code == 200:
            result = response.json()
            print(f"✅ Training Status: {result['status']}")
            print(f"🤖 Best Model: {result['results']['best_model']}")
            print(f"📊 Accuracy: {result['results']['accuracy']}")
            print(f"🎯 Target Achieved: {result['results']['target_achieved']}")
            print(f"⚡ Actual Training Time: {training_time:.1f} seconds")
        else:
            print(f"❌ Training failed: {response.status_code}")
            print(f"Response: {response.text}")
            return False
    except Exception as e:
        print(f"❌ Training error: {e}")
        return False
    
    # Test 3: Quick prediction test
    print("\n3️⃣ Testing prediction...")
    try:
        with open("test_healthy_laptop.csv", "rb") as f:
            files = {"file": f}
            response = requests.post(f"{base_url}/predict", files=files, timeout=30)
        
        if response.status_code == 200:
            result = response.json()
            prediction = result['prediction']
            
            rul = prediction['remaining_useful_life']
            health = prediction['health_status']
            
            print(f"✅ RUL: {rul['average']} {rul['unit']}")
            print(f"💚 Health: {health['status']} {health['icon']}")
            print(f"🎲 Confidence: {prediction['confidence_score']}%")
            print(f"📈 Model Accuracy: {prediction['model_accuracy']}%")
        else:
            print(f"❌ Prediction failed: {response.status_code}")
            print(f"Response: {response.text}")
    except Exception as e:
        print(f"❌ Prediction error: {e}")
    
    print("\n🎉 Fast system testing completed!")
    return True

if __name__ == "__main__":
    test_fast_system()