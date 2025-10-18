import React from 'react';
import { Clock, Activity, TrendingUp, RotateCcw, AlertTriangle, CheckCircle, Zap, Thermometer } from 'lucide-react';

const PredictionResult = ({ data, onReset }) => {
  const { prediction, insights, recommendations, model_info, data_summary } = data;
  const { remaining_useful_life, health_status, confidence_score, model_accuracy } = prediction;
  
  // Convert RUL to days and hours for display
  const rulDays = remaining_useful_life.unit === 'days' ? 
    remaining_useful_life.average : 
    Math.round(remaining_useful_life.average / 24);
  const rulHours = remaining_useful_life.unit === 'hours' ? 
    remaining_useful_life.average : 
    Math.round(remaining_useful_life.average * 24);

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'excellent':
        return 'bg-green-50 text-green-800 border-green-200';
      case 'good':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'healthy':
        return 'bg-green-50 text-green-800 border-green-200';
      case 'warning':
        return 'bg-yellow-50 text-yellow-800 border-yellow-200';
      case 'critical':
        return 'bg-red-50 text-red-800 border-red-200';
      case 'failure imminent':
        return 'bg-red-100 text-red-900 border-red-300';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getProgressColor = (days) => {
    if (days > 60) return 'bg-green-500';
    if (days > 30) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getProgressWidth = (days) => {
    const maxDays = 365; // Assumed maximum (1 year)
    return Math.min((days / maxDays) * 100, 100);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Prediction Results</h2>
        <button
          onClick={onReset}
          className="btn-secondary flex items-center space-x-2"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Upload New File</span>
        </button>
      </div>

      {/* Main Result Card */}
      <div className="card bg-gradient-to-br from-white to-gray-50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* RUL Display */}
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {rulDays}
                <span className="text-lg font-normal text-gray-600 ml-1">days</span>
              </div>
              <div className="text-lg text-gray-600">
                ({rulHours} hours)
              </div>
              <p className="text-sm text-gray-500 mt-2">Remaining Useful Life</p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>RUL Progress</span>
                <span>{Math.round(getProgressWidth(rulDays))}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(rulDays)}`}
                  style={{ width: `${getProgressWidth(rulDays)}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Health Status */}
          <div className="space-y-4">
            <div className={`rounded-lg border-2 p-4 text-center ${getStatusClass(health_status.status)}`}>
              <div className="text-3xl mb-2">{health_status.icon}</div>
              <div className="text-xl font-semibold">{health_status.status}</div>
              <div className="text-sm opacity-75 mt-1">Current Health Status</div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg border p-3 text-center">
                <div className="text-lg font-semibold text-blue-600">
                  {Math.round(confidence_score)}%
                </div>
                <div className="text-xs text-gray-600">Confidence</div>
              </div>
              <div className="bg-white rounded-lg border p-3 text-center">
                <div className="text-lg font-semibold text-green-600">
                  {Math.round(model_accuracy)}%
                </div>
                <div className="text-xs text-gray-600">Accuracy</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Data Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <Clock className="h-8 w-8 text-primary-600 mx-auto mb-3" />
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {data_summary.total_records}
          </div>
          <div className="text-sm text-gray-600">Data Points</div>
        </div>

        <div className="card text-center">
          <Activity className="h-8 w-8 text-orange-600 mx-auto mb-3" />
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {Math.round(data_summary.avg_cpu_temperature)}°C
          </div>
          <div className="text-sm text-gray-600">Avg CPU Temp</div>
        </div>

        <div className="card text-center">
          <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-3" />
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {Math.round(data_summary.avg_fan_speed)}
          </div>
          <div className="text-sm text-gray-600">Avg Fan RPM</div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Recommendations
        </h3>
        <div className="space-y-3">
          {(health_status.status === 'Critical' || health_status.status === 'Failure Imminent') && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-800">
                <strong>Immediate Action Required:</strong> Your laptop shows signs of critical wear. 
                Consider backing up important data and planning for replacement soon.
              </p>
            </div>
          )}
          
          {health_status.status === 'Warning' && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-sm text-yellow-800">
                <strong>Monitor Closely:</strong> Increased monitoring recommended. 
                Consider reducing intensive workloads and ensuring proper cooling.
              </p>
            </div>
          )}
          
          {(health_status.status === 'Excellent' || health_status.status === 'Good' || health_status.status === 'Healthy') && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-sm text-green-800">
                <strong>Good Condition:</strong> Your laptop is operating within normal parameters. 
                Continue regular maintenance and monitoring.
              </p>
            </div>
          )}
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-800">
              <strong>General Tips:</strong> Keep your laptop clean, ensure proper ventilation, 
              and avoid extreme temperatures to maximize lifespan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionResult;