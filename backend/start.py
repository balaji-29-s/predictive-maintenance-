#!/usr/bin/env python3
"""
Simple startup script for Kiro's Fast RUL Backend
"""

import uvicorn
import sys
import os

# Add current directory to path
sys.path.insert(0, os.path.dirname(__file__))

if __name__ == "__main__":
    print("=" * 60)
    print("🚀 Starting Kiro's Fast High-Accuracy RUL Backend")
    print("=" * 60)
    print("📍 Backend will be available at: http://localhost:8000")
    print("📚 API Documentation: http://localhost:8000/docs")
    print("=" * 60)
    print()
    
    try:
        uvicorn.run(
            "app_kiro:app",
            host="0.0.0.0",
            port=8000,
            log_level="info"
        )
    except KeyboardInterrupt:
        print("\n👋 Backend stopped")
    except Exception as e:
        print(f"\n❌ Error starting backend: {e}")
        import traceback
        traceback.print_exc()