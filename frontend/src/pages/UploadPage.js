import React, { useState } from 'react';
import FileUpload from '../components/FileUpload';
import AdvancedPredictionResult from '../components/AdvancedPredictionResult';
import DataVisualization from '../components/DataVisualization';
import { predictRUL } from '../utils/api';

const UploadPage = () => {
  const [predictionData, setPredictionData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileUpload = async (file) => {
    setLoading(true);
    setError(null);
    setPredictionData(null);

    try {
      const result = await predictRUL(file);
      setPredictionData(result);
    } catch (err) {
      setError(err.message || 'Failed to process file. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPredictionData(null);
    setError(null);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Upload Sensor Data
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Upload your ESP32 sensor data CSV file to get an AI-powered prediction 
          of your laptop's remaining useful life.
        </p>
      </div>

      {/* File Upload Section */}
      {!predictionData && (
        <div className="max-w-2xl mx-auto">
          <FileUpload 
            onFileUpload={handleFileUpload}
            loading={loading}
            error={error}
          />
        </div>
      )}

      {/* Results Section */}
      {predictionData && (
        <div className="space-y-8 animate-fade-in">
          <AdvancedPredictionResult 
            data={predictionData}
            onReset={handleReset}
          />
          
          <DataVisualization 
            insights={predictionData.insights}
            dataSummary={predictionData.data_summary}
          />
        </div>
      )}

      {/* Instructions */}
      {!predictionData && !loading && (
        <div className="max-w-4xl mx-auto">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              CSV File Requirements
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600">
                Upload your ESP32 sensor data CSV file. The system will automatically detect and analyze your data structure.
              </p>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2">🤖 Intelligent Data Processing</h4>
                <ul className="space-y-1 text-sm text-blue-800">
                  <li>• <strong>Auto-Detection:</strong> Automatically identifies sensor types and target variables</li>
                  <li>• <strong>Dynamic Analysis:</strong> Adapts to your specific dataset structure</li>
                  <li>• <strong>Smart Preprocessing:</strong> Handles missing values and outliers automatically</li>
                  <li>• <strong>Feature Engineering:</strong> Creates optimal features for prediction</li>
                </ul>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">📊 Supported Sensor Types</h4>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                  <div>• Temperature sensors</div>
                  <div>• Vibration/acceleration</div>
                  <div>• Fan speed (RPM)</div>
                  <div>• Power consumption</div>
                  <div>• Battery voltage</div>
                  <div>• Environmental sensors</div>
                  <div>• Health indices</div>
                  <div>• Usage metrics</div>
                </div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-green-800">
                  <strong>🚀 New:</strong> Advanced AI system automatically adapts to your ESP32 sensor data format. 
                  No manual configuration needed - just upload and predict!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadPage;