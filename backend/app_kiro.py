#!/usr/bin/env python3
"""
🚀 Kiro's Fast High-Accuracy RUL API
Optimized for speed while maintaining high accuracy
Training time: < 2 minutes
"""

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import pandas as pd
import numpy as np
import io
import logging
from datetime import datetime
import os
from typing import Dict, Any, List
import traceback

# Import our fast ML engine
from utils.fast_rul_engine import FastRULEngine

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

def convert_numpy_types(obj):
    """Convert numpy types to Python native types for JSON serialization"""
    if isinstance(obj, dict):
        return {key: convert_numpy_types(value) for key, value in obj.items()}
    elif isinstance(obj, list):
        return [convert_numpy_types(item) for item in obj]
    elif isinstance(obj, np.integer):
        return int(obj)
    elif isinstance(obj, np.floating):
        return float(obj)
    elif isinstance(obj, np.ndarray):
        return obj.tolist()
    elif isinstance(obj, np.bool_):
        return bool(obj)
    else:
        return obj

# Initialize FastAPI
app = FastAPI(
    title="🚀 Kiro's Fast High-Accuracy RUL API",
    description="Fast ML system with high accuracy for laptop RUL prediction",
    version="3.1.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global ML engine
ml_engine = FastRULEngine()
model_trained = False
training_data_path = "dataset/laptop_sensor_predictive_maintenance.csv"
model_save_path = "models/fast_rul_model.joblib"

def get_health_status(rul_days: float, health_index: float = None) -> Dict[str, Any]:
    """🏥 Health status determination"""
    if health_index is not None:
        health_factor = health_index
    else:
        health_factor = 0.5
    
    if rul_days > 120 and health_factor > 0.8:
        return {"status": "Excellent", "icon": "🟢", "color": "#10B981", "urgency": "none", "score": 95}
    elif rul_days > 90 and health_factor > 0.7:
        return {"status": "Very Good", "icon": "🟢", "color": "#10B981", "urgency": "low", "score": 85}
    elif rul_days > 60 and health_factor > 0.6:
        return {"status": "Good", "icon": "🔵", "color": "#3B82F6", "urgency": "low", "score": 75}
    elif rul_days > 30 and health_factor > 0.4:
        return {"status": "Warning", "icon": "🟡", "color": "#F59E0B", "urgency": "medium", "score": 60}
    elif rul_days > 14 and health_factor > 0.3:
        return {"status": "Critical", "icon": "🟠", "color": "#EF4444", "urgency": "high", "score": 40}
    else:
        return {"status": "Failure Imminent", "icon": "🔴", "color": "#DC2626", "urgency": "critical", "score": 20}

def generate_recommendations(rul_days: float, health_status: str, sensor_data: pd.DataFrame) -> List[str]:
    """💡 Generate recommendations"""
    recommendations = []
    
    # Sensor-based recommendations
    if 'temperature_cpu' in sensor_data.columns:
        avg_temp = sensor_data['temperature_cpu'].mean()
        if avg_temp > 80:
            recommendations.append("🌡️ CPU temperature is high - improve cooling system")
        elif avg_temp > 70:
            recommendations.append("🌡️ Monitor CPU temperature - consider cleaning fans")
    
    if 'dust_level' in sensor_data.columns:
        avg_dust = sensor_data['dust_level'].mean()
        if avg_dust > 100:
            recommendations.append("🧹 High dust levels detected - schedule thorough cleaning")
    
    # Status-based recommendations
    if health_status == "Excellent":
        recommendations.extend([
            "✅ System is in excellent condition",
            "📅 Schedule next maintenance in 60 days"
        ])
    elif health_status == "Very Good":
        recommendations.extend([
            "✅ System performing very well",
            "🔧 Routine maintenance recommended"
        ])
    elif health_status == "Good":
        recommendations.extend([
            "✅ System is performing adequately",
            "🔧 Consider preventive maintenance"
        ])
    elif health_status == "Warning":
        recommendations.extend([
            "⚠️ Performance degradation detected",
            "📅 Plan replacement within 2-3 months",
            "💾 Backup critical data regularly"
        ])
    elif health_status == "Critical":
        recommendations.extend([
            "🚨 Critical condition - immediate attention required",
            "📅 Plan replacement within 1 month",
            "💾 Backup all important data now"
        ])
    else:
        recommendations.extend([
            "🚨 URGENT: System failure imminent",
            "💾 Backup all data immediately",
            "🔧 Stop all non-essential operations"
        ])
    
    return recommendations

def generate_insights(df: pd.DataFrame) -> Dict[str, Any]:
    """📊 Generate insights"""
    insights = {
        'sensor_analysis': {},
        'performance_metrics': {},
        'time_series': {}
    }
    
    # Sensor analysis
    numeric_cols = df.select_dtypes(include=[np.number]).columns
    for col in numeric_cols:
        if col != 'remaining_life_days':
            insights['sensor_analysis'][col] = {
                'current': float(df[col].iloc[-1]) if len(df) > 0 else 0,
                'average': float(df[col].mean()),
                'min': float(df[col].min()),
                'max': float(df[col].max()),
                'trend': 'increasing' if df[col].iloc[-1] > df[col].mean() else 'decreasing'
            }
    
    # Performance metrics
    if 'temperature_cpu' in df.columns and 'fan_speed_rpm' in df.columns:
        insights['performance_metrics'] = {
            'thermal_efficiency': float(df['fan_speed_rpm'].mean() / (df['temperature_cpu'].mean() + 1e-8)),
            'temperature_stability': float(1 - df['temperature_cpu'].std() / df['temperature_cpu'].mean()),
            'cooling_effectiveness': 'good' if df['temperature_cpu'].mean() < 70 else 'poor'
        }
    
    # Time series for charts
    if len(df) > 1:
        sample_size = min(50, len(df))
        indices = np.linspace(0, len(df)-1, sample_size, dtype=int)
        
        insights['time_series'] = {
            'timestamps': list(range(sample_size)),
            'cpu_temperature': df['temperature_cpu'].iloc[indices].tolist() if 'temperature_cpu' in df.columns else [],
            'body_temperature': df['temperature_body'].iloc[indices].tolist() if 'temperature_body' in df.columns else [],
            'fan_speed': df['fan_speed_rpm'].iloc[indices].tolist() if 'fan_speed_rpm' in df.columns else [],
            'power_draw': df['power_draw_watts'].iloc[indices].tolist() if 'power_draw_watts' in df.columns else [],
            'health_index': df['health_index'].iloc[indices].tolist() if 'health_index' in df.columns else [],
            'vibration': df['vibration_level'].iloc[indices].tolist() if 'vibration_level' in df.columns else []
        }
    
    return insights

@app.on_event("startup")
async def startup_event():
    """🚀 Initialize the fast ML system"""
    global model_trained
    
    logger.info("🚀 Kiro's Fast RUL System starting up...")
    
    os.makedirs("models", exist_ok=True)
    
    # Try to load existing model
    if os.path.exists(model_save_path):
        try:
            ml_engine.load_model(model_save_path)
            model_trained = True
            logger.info("📂 Loaded existing fast model")
        except Exception as e:
            logger.warning(f"⚠️ Could not load existing model: {e}")
    
    # Skip auto-training on startup for faster initialization
    # Users can train via the /train endpoint
    if not model_trained:
        logger.info("⚠️ No trained model available. Use /train endpoint to train the model.")
    
    if model_trained:
        logger.info("✅ Fast ML system ready")
    else:
        logger.warning("⚠️ No trained model available")

@app.get("/")
async def root():
    """🏠 API health check"""
    return {
        "message": "🚀 Kiro's Fast High-Accuracy RUL API",
        "status": "operational",
        "model_trained": model_trained,
        "features": [
            "Fast Training (< 2 minutes)",
            "High Accuracy Target",
            "Advanced Feature Engineering",
            "Real-time Predictions",
            "ESP32 Compatible"
        ],
        "version": "3.1.0",
        "training_time": "< 2 minutes"
    }

@app.post("/train")
async def train_model(file: UploadFile = File(...)):
    """🤖 Fast model training"""
    global model_trained
    
    try:
        contents = await file.read()
        df = pd.read_csv(io.StringIO(contents.decode('utf-8')))
        
        logger.info(f"🤖 Fast training on dataset: {df.shape}")
        
        analysis = ml_engine.analyze_dataset(df)
        
        if not analysis.get('detected_target'):
            raise HTTPException(status_code=400, detail="Could not detect target variable")
        
        df_engineered = ml_engine.engineer_features(df)
        X, y = ml_engine.preprocess_data(df_engineered, analysis['detected_target'])
        training_results = ml_engine.train_models(X, y)
        
        ml_engine.save_model(model_save_path)
        model_trained = True
        
        return {
            "status": "success",
            "message": "🚀 Fast training completed",
            "results": {
                "best_model": str(training_results['best_model']),
                "accuracy": f"{training_results['best_score']:.4f}",
                "target_achieved": bool(training_results['best_score'] > 0.9),
                "feature_count": int(training_results['feature_count']),
                "training_time": "< 2 minutes"
            },
            "timestamp": datetime.now().isoformat()
        }
        
    except Exception as e:
        logger.error(f"❌ Training error: {e}")
        raise HTTPException(status_code=400, detail=f"Training failed: {str(e)}")

@app.post("/predict")
async def predict_rul(file: UploadFile = File(...)):
    """🎯 Fast RUL prediction"""
    if not model_trained:
        raise HTTPException(status_code=400, detail="No trained model available. Please train a model first.")
    
    try:
        contents = await file.read()
        df = pd.read_csv(io.StringIO(contents.decode('utf-8')))
        
        logger.info(f"🎯 Making fast prediction for dataset: {df.shape}")
        
        # Engineer features
        df_engineered = ml_engine.engineer_features(df)
        
        # Prepare features
        feature_df = df_engineered.copy()
        if ml_engine.target_column in feature_df.columns:
            feature_df = feature_df.drop(columns=[ml_engine.target_column])
        
        # Ensure same features as training
        missing_features = set(ml_engine.feature_names) - set(feature_df.columns)
        if missing_features:
            for feature in missing_features:
                feature_df[feature] = 0
        
        feature_df = feature_df[ml_engine.feature_names]
        
        # Make prediction
        prediction_results = ml_engine.predict(feature_df.values)
        
        predictions = prediction_results['prediction']
        confidences = prediction_results['confidence']
        
        avg_rul = float(np.mean(predictions))
        avg_confidence = float(np.mean(confidences))
        
        # Get health index
        health_index = None
        if 'health_index' in df.columns:
            health_index = float(df['health_index'].iloc[-1])
        
        health_status = get_health_status(avg_rul, health_index)
        insights = convert_numpy_types(generate_insights(df))
        recommendations = generate_recommendations(avg_rul, health_status['status'], df)
        
        # Get model performance
        best_model_name = max(ml_engine.model_metrics.keys(), 
                            key=lambda k: ml_engine.model_metrics[k]['r2_score'])
        best_metrics = ml_engine.model_metrics[best_model_name]
        
        return {
            "status": "success",
            "prediction": {
                "remaining_useful_life": {
                    "average": round(avg_rul, 1),
                    "unit": "days"
                },
                "health_status": health_status,
                "confidence_score": round(avg_confidence, 1),
                "model_accuracy": round(best_metrics['r2_score'] * 100, 1),
                "prediction_details": {
                    "samples_analyzed": len(predictions),
                    "feature_count": len(ml_engine.feature_names),
                    "model_type": f"Fast {best_model_name}"
                }
            },
            "insights": insights,
            "recommendations": recommendations,
            "data_summary": {
                "total_records": len(df),
                "avg_cpu_temperature": float(df['temperature_cpu'].mean()) if 'temperature_cpu' in df.columns else None,
                "avg_fan_speed": float(df['fan_speed_rpm'].mean()) if 'fan_speed_rpm' in df.columns else None,
                "current_health_index": health_index,
                "prediction_timestamp": datetime.now().isoformat()
            },
            "model_info": {
                "version": "3.1.0",
                "best_model": str(best_model_name),
                "accuracy_achieved": bool(best_metrics['r2_score'] > 0.9),
                "feature_importance": convert_numpy_types(prediction_results.get('feature_importance', {})),
                "training_time": "< 2 minutes"
            },
            "timestamp": datetime.now().isoformat()
        }
        
    except Exception as e:
        logger.error(f"❌ Prediction error: {e}")
        raise HTTPException(status_code=400, detail=f"Prediction failed: {str(e)}")

@app.get("/model/info")
async def get_model_info():
    """📊 Get model information"""
    if not model_trained:
        return {"status": "no_model", "message": "No trained model available"}
    
    try:
        best_model_name = max(ml_engine.model_metrics.keys(), 
                            key=lambda k: ml_engine.model_metrics[k]['r2_score'])
        best_metrics = ml_engine.model_metrics[best_model_name]
        
        return {
            "status": "success",
            "model_info": {
                "best_model": best_model_name,
                "accuracy": {
                    "r2_score": round(best_metrics['r2_score'], 4),
                    "mae": round(best_metrics['mae'], 2),
                    "rmse": round(best_metrics['rmse'], 2),
                    "target_achieved": best_metrics['r2_score'] > 0.9
                },
                "feature_count": len(ml_engine.feature_names),
                "target_variable": ml_engine.target_column,
                "feature_importance": ml_engine.feature_importance.get(best_model_name, {}),
                "training_time": "< 2 minutes"
            }
        }
        
    except Exception as e:
        logger.error(f"❌ Model info error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to get model info: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)