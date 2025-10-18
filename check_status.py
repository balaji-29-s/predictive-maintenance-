#!/usr/bin/env python3
"""
Quick status check for Kiro's RUL System
"""

import requests
import subprocess
import sys

def check_backend():
    """Check if backend is running"""
    print("🔍 Checking Backend Status...")
    print("=" * 50)
    
    try:
        response = requests.get("http://localhost:8000/", timeout=5)
        if response.status_code == 200:
            data = response.json()
            print("✅ Backend is RUNNING")
            print(f"   Version: {data.get('version', 'Unknown')}")
            print(f"   Status: {data.get('status', 'Unknown')}")
            print(f"   Model Trained: {data.get('model_trained', False)}")
            print(f"   Training Time: {data.get('training_time', 'N/A')}")
            return True
        else:
            print(f"❌ Backend returned status code: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Backend is NOT RUNNING (Connection refused)")
        print("   Run: restart_backend.bat")
        return False
    except requests.exceptions.Timeout:
        print("⚠️ Backend is SLOW or STUCK (Timeout)")
        print("   The backend might be training or crashed")
        print("   Run: restart_backend.bat")
        return False
    except Exception as e:
        print(f"❌ Error checking backend: {e}")
        return False

def check_frontend():
    """Check if frontend is running"""
    print("\n🔍 Checking Frontend Status...")
    print("=" * 50)
    
    try:
        response = requests.get("http://localhost:3000/", timeout=5)
        if response.status_code == 200:
            print("✅ Frontend is RUNNING")
            print("   URL: http://localhost:3000")
            return True
        else:
            print(f"⚠️ Frontend returned status code: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Frontend is NOT RUNNING")
        print("   Run: cd frontend && npm start")
        return False
    except Exception as e:
        print(f"❌ Error checking frontend: {e}")
        return False

def check_python_processes():
    """Check Python processes"""
    print("\n🔍 Python Processes Running...")
    print("=" * 50)
    
    try:
        if sys.platform == 'win32':
            result = subprocess.run(['tasklist', '/FI', 'IMAGENAME eq python.exe'], 
                                  capture_output=True, text=True)
            if 'python.exe' in result.stdout:
                lines = [l for l in result.stdout.split('\n') if 'python.exe' in l]
                print(f"Found {len(lines)} Python process(es)")
                for line in lines[:5]:  # Show first 5
                    print(f"   {line.strip()}")
            else:
                print("No Python processes found")
        else:
            result = subprocess.run(['ps', 'aux'], capture_output=True, text=True)
            lines = [l for l in result.stdout.split('\n') if 'python' in l.lower()]
            print(f"Found {len(lines)} Python process(es)")
            for line in lines[:5]:
                print(f"   {line.strip()}")
    except Exception as e:
        print(f"Could not check processes: {e}")

def main():
    print("\n🚀 Kiro's RUL System Status Check")
    print("=" * 50)
    
    backend_ok = check_backend()
    frontend_ok = check_frontend()
    check_python_processes()
    
    print("\n" + "=" * 50)
    print("📊 Summary:")
    print(f"   Backend:  {'✅ OK' if backend_ok else '❌ NOT RUNNING'}")
    print(f"   Frontend: {'✅ OK' if frontend_ok else '❌ NOT RUNNING'}")
    
    if not backend_ok:
        print("\n💡 To fix backend:")
        print("   1. Run: restart_backend.bat")
        print("   2. Wait 10 seconds")
        print("   3. Run this script again")
    
    if not frontend_ok:
        print("\n💡 To fix frontend:")
        print("   1. Open terminal in 'frontend' folder")
        print("   2. Run: npm start")
    
    print("\n" + "=" * 50)

if __name__ == "__main__":
    main()