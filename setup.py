#!/usr/bin/env python3
"""
Setup script for Laptop RUL Prediction System
Automates the installation and configuration process
"""

import os
import sys
import subprocess
import platform
import json
from pathlib import Path

class RULSystemSetup:
    def __init__(self):
        self.project_root = Path(__file__).parent
        self.backend_dir = self.project_root / "backend"
        self.frontend_dir = self.project_root / "frontend"
        self.system = platform.system().lower()
        
    def print_header(self, message):
        """Print formatted header"""
        print("\n" + "="*60)
        print(f" {message}")
        print("="*60)
    
    def run_command(self, command, cwd=None, shell=True):
        """Run shell command with error handling"""
        try:
            if cwd:
                result = subprocess.run(command, cwd=cwd, shell=shell, 
                                      capture_output=True, text=True, check=True)
            else:
                result = subprocess.run(command, shell=shell, 
                                      capture_output=True, text=True, check=True)
            return True, result.stdout
        except subprocess.CalledProcessError as e:
            return False, e.stderr
    
    def check_prerequisites(self):
        """Check if required software is installed"""
        self.print_header("Checking Prerequisites")
        
        prerequisites = {
            'python': ['python', '--version'],
            'node': ['node', '--version'],
            'npm': ['npm', '--version'],
            'pip': ['pip', '--version']
        }
        
        missing = []
        
        for name, command in prerequisites.items():
            success, output = self.run_command(' '.join(command))
            if success:
                version = output.strip()
                print(f"✅ {name}: {version}")
            else:
                print(f"❌ {name}: Not found")
                missing.append(name)
        
        if missing:
            print(f"\n⚠️  Missing prerequisites: {', '.join(missing)}")
            print("Please install the missing software before continuing.")
            return False
        
        print("\n✅ All prerequisites are installed!")
        return True
    
    def setup_backend(self):
        """Setup Python backend"""
        self.print_header("Setting up Backend (Python/FastAPI)")
        
        # Create virtual environment
        print("Creating Python virtual environment...")
        venv_path = self.backend_dir / "venv"
        
        if not venv_path.exists():
            success, output = self.run_command(f"python -m venv {venv_path}")
            if not success:
                print(f"❌ Failed to create virtual environment: {output}")
                return False
        
        # Determine activation script based on OS
        if self.system == "windows":
            activate_script = venv_path / "Scripts" / "activate.bat"
            pip_path = venv_path / "Scripts" / "pip"
        else:
            activate_script = venv_path / "bin" / "activate"
            pip_path = venv_path / "bin" / "pip"
        
        # Install Python dependencies
        print("Installing Python dependencies...")
        requirements_file = self.backend_dir / "requirements.txt"
        
        success, output = self.run_command(f"{pip_path} install -r {requirements_file}")
        if not success:
            print(f"❌ Failed to install Python dependencies: {output}")
            return False
        
        print("✅ Backend setup completed!")
        return True
    
    def setup_frontend(self):
        """Setup React frontend"""
        self.print_header("Setting up Frontend (React/Node.js)")
        
        # Install Node.js dependencies
        print("Installing Node.js dependencies...")
        success, output = self.run_command("npm install", cwd=self.frontend_dir)
        if not success:
            print(f"❌ Failed to install Node.js dependencies: {output}")
            return False
        
        # Install TailwindCSS
        print("Setting up TailwindCSS...")
        success, output = self.run_command("npm install -D tailwindcss postcss autoprefixer", 
                                         cwd=self.frontend_dir)
        if not success:
            print(f"⚠️  TailwindCSS setup warning: {output}")
        
        print("✅ Frontend setup completed!")
        return True
    
    def create_env_files(self):
        """Create environment configuration files"""
        self.print_header("Creating Environment Configuration")
        
        # Backend .env file
        backend_env = self.backend_dir / ".env"
        if not backend_env.exists():
            env_content = """# Backend Environment Configuration
PYTHONPATH=.
CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
MODEL_PATH=./models/rul_model.joblib
LOG_LEVEL=INFO
"""
            with open(backend_env, 'w') as f:
                f.write(env_content)
            print("✅ Created backend .env file")
        
        # Frontend .env file
        frontend_env = self.frontend_dir / ".env"
        if not frontend_env.exists():
            env_content = """# Frontend Environment Configuration
REACT_APP_API_URL=http://localhost:8000
REACT_APP_APP_NAME=Laptop RUL Predictor
GENERATE_SOURCEMAP=false
"""
            with open(frontend_env, 'w') as f:
                f.write(env_content)
            print("✅ Created frontend .env file")
    
    def create_startup_scripts(self):
        """Create convenient startup scripts"""
        self.print_header("Creating Startup Scripts")
        
        # Backend startup script
        if self.system == "windows":
            backend_script = self.project_root / "start_backend.bat"
            script_content = """@echo off
echo Starting Laptop RUL Prediction Backend...
cd backend
call venv\\Scripts\\activate.bat
python app.py
pause
"""
        else:
            backend_script = self.project_root / "start_backend.sh"
            script_content = """#!/bin/bash
echo "Starting Laptop RUL Prediction Backend..."
cd backend
source venv/bin/activate
python app.py
"""
        
        with open(backend_script, 'w') as f:
            f.write(script_content)
        
        if self.system != "windows":
            os.chmod(backend_script, 0o755)
        
        # Frontend startup script
        if self.system == "windows":
            frontend_script = self.project_root / "start_frontend.bat"
            script_content = """@echo off
echo Starting Laptop RUL Prediction Frontend...
cd frontend
npm start
pause
"""
        else:
            frontend_script = self.project_root / "start_frontend.sh"
            script_content = """#!/bin/bash
echo "Starting Laptop RUL Prediction Frontend..."
cd frontend
npm start
"""
        
        with open(frontend_script, 'w') as f:
            f.write(script_content)
        
        if self.system != "windows":
            os.chmod(frontend_script, 0o755)
        
        print("✅ Created startup scripts")
    
    def test_installation(self):
        """Test the installation"""
        self.print_header("Testing Installation")
        
        # Test backend import
        print("Testing backend modules...")
        try:
            sys.path.insert(0, str(self.backend_dir))
            from utils.ml_model import RULPredictor
            from utils.data_processor import DataProcessor
            print("✅ Backend modules imported successfully")
        except ImportError as e:
            print(f"❌ Backend import error: {e}")
            return False
        
        # Test dataset
        dataset_path = self.project_root / "dataset" / "laptop_sensor_predictive_maintenance.csv"
        if dataset_path.exists():
            print("✅ Sample dataset found")
        else:
            print("❌ Sample dataset not found")
            return False
        
        print("✅ Installation test completed!")
        return True
    
    def print_completion_message(self):
        """Print completion message with instructions"""
        self.print_header("Setup Complete!")
        
        print("""
🎉 Laptop RUL Prediction System has been successfully set up!

📋 Next Steps:

1. Start the Backend:
   - Windows: Double-click 'start_backend.bat'
   - Linux/Mac: Run './start_backend.sh'
   - Manual: cd backend && source venv/bin/activate && python app.py

2. Start the Frontend (in a new terminal):
   - Windows: Double-click 'start_frontend.bat'
   - Linux/Mac: Run './start_frontend.sh'
   - Manual: cd frontend && npm start

3. Access the Application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

4. Upload Sample Data:
   - Use the file: dataset/laptop_sensor_predictive_maintenance.csv
   - Or generate new data with the ESP32 script: esp32/sensor_logger.py

📚 Additional Resources:
   - README.md: Complete documentation
   - notebooks/eda_analysis.ipynb: Data analysis notebook
   - esp32/sensor_logger.py: ESP32 sensor logging script

🐳 Docker Alternative:
   - Run: docker-compose up -d
   - Access: Same URLs as above

Happy predicting! 🚀
        """)
    
    def run_setup(self):
        """Run the complete setup process"""
        print("🔧 Laptop RUL Prediction System Setup")
        print("=====================================")
        
        if not self.check_prerequisites():
            return False
        
        if not self.setup_backend():
            return False
        
        if not self.setup_frontend():
            return False
        
        self.create_env_files()
        self.create_startup_scripts()
        
        if not self.test_installation():
            print("\n⚠️  Installation completed with warnings. Please check the errors above.")
            return False
        
        self.print_completion_message()
        return True

def main():
    """Main setup function"""
    setup = RULSystemSetup()
    
    try:
        success = setup.run_setup()
        if success:
            sys.exit(0)
        else:
            sys.exit(1)
    except KeyboardInterrupt:
        print("\n\n❌ Setup cancelled by user")
        sys.exit(1)
    except Exception as e:
        print(f"\n❌ Setup failed with error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()