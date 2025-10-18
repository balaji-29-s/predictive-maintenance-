import React from 'react';
import { 
  Clock, Activity, TrendingUp, RotateCcw, AlertTriangle, CheckCircle, 
  Zap, Thermometer, Battery, Fan, Gauge, Shield, Target, Award 
} from 'lucide-react';

const AdvancedPredictionResult = ({ data, onReset }) => {
  const { prediction, insights, recommendations, model_info, data_summary } = data;
  const { remaining_useful_life, health_status, confidence_score, model_accuracy } = prediction;
  
  // Convert RUL to days and hours for display
  const rulDays = remaining_useful_life.average;
  const rulHours = Math.round(rulDays * 24);
  
  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'excellent':
        return 'bg-green-50 text-green-800 border-green-200';
      case 'very good':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'good':
        return 'bg-blue-50 text-blue-800 border-blue-200';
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
    if (days > 90) return 'bg-green-500';
    if (days > 60) return 'bg-blue-500';
    if (days > 30) return 'bg-yellow-500';
    if (days > 14) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getProgressWidth = (days) => {
    const maxDays = 365;
    return Math.min((days / maxDays) * 100, 100);
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-green-600';
    if (confidence >= 70) return 'text-blue-600';
    if (confidence >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getAccuracyBadge = (accuracy) => {
    if (accuracy >= 90) return { color: 'bg-green-100 text-green-800', icon: <Award className="h-4 w-4" />, text: 'Excellent' };
    if (accuracy >= 70) return { color: 'bg-blue-100 text-blue-800', icon: <Target className="h-4 w-4" />, text: 'Good' };
    if (accuracy >= 50) return { color: 'bg-yellow-100 text-yellow-800', icon: <Gauge className="h-4 w-4" />, text: 'Fair' };
    return { color: 'bg-red-100 text-red-800', icon: <AlertTriangle className="h-4 w-4" />, text: 'Low' };
  };

  const accuracyBadge = getAccuracyBadge(model_accuracy);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Advanced Prediction Results</h2>
          <p className="text-gray-600 mt-1">AI-powered laptop health analysis with {model_info?.best_model || 'Advanced ML'}</p>
        </div>
        <button
          onClick={onReset}
          className="btn-secondary flex items-center space-x-2"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Upload New File</span>
        </button>
      </div>

      {/* Main Result Card */}
      <div className="card bg-gradient-to-br from-white to-gray-50 border-2">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* RUL Display */}
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-5xl font-bold text-gray-900 mb-2">
                {Math.round(rulDays)}
                <span className="text-xl font-normal text-gray-600 ml-2">days</span>
              </div>
              <div className="text-lg text-gray-600">
                ({rulHours.toLocaleString()} hours)
              </div>
              <p className="text-sm text-gray-500 mt-2">Remaining Useful Life</p>
              {remaining_useful_life.confidence_range && (
                <p className="text-xs text-gray-400 mt-1">Range: {remaining_useful_life.confidence_range}</p>
              )}
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Lifespan Progress</span>
                <span>{Math.round(getProgressWidth(rulDays))}% remaining</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className={`h-4 rounded-full transition-all duration-500 ${getProgressColor(rulDays)}`}
                  style={{ width: `${getProgressWidth(rulDays)}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Health Status */}
          <div className="space-y-4">
            <div className={`rounded-lg border-2 p-6 text-center ${getStatusClass(health_status.status)}`}>
              <div className="text-4xl mb-3">{health_status.icon}</div>
              <div className="text-xl font-semibold">{health_status.status}</div>
              <div className="text-sm opacity-75 mt-1">Current Health Status</div>
              {health_status.score && (
                <div className="text-lg font-bold mt-2">{health_status.score}/100</div>
              )}
            </div>

            {/* Advanced Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg border p-4 text-center">
                <div className={`text-xl font-bold ${getConfidenceColor(confidence_score)}`}>
                  {Math.round(confidence_score)}%
                </div>
                <div className="text-xs text-gray-600 mt-1">Confidence</div>
                {confidence_score >= 90 && <CheckCircle className="h-4 w-4 text-green-500 mx-auto mt-1" />}
              </div>
              <div className="bg-white rounded-lg border p-4 text-center">
                <div className={`flex items-center justify-center space-x-1 ${accuracyBadge.color} rounded-full px-2 py-1`}>
                  {accuracyBadge.icon}
                  <span className="text-sm font-semibold">{Math.round(model_accuracy)}%</span>
                </div>
                <div className="text-xs text-gray-600 mt-1">Model Accuracy</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sensor Analysis Cards */}
      {insights?.sensor_analysis && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Temperature */}
          {insights.sensor_analysis.temperature_cpu && (
            <div className="card text-center">
              <Thermometer className={`h-8 w-8 mx-auto mb-3 ${
                insights.sensor_analysis.temperature_cpu.current > 80 ? 'text-red-500' : 
                insights.sensor_analysis.temperature_cpu.current > 70 ? 'text-yellow-500' : 'text-green-500'
              }`} />
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {Math.round(insights.sensor_analysis.temperature_cpu.current)}°C
              </div>
              <div className="text-sm text-gray-600">CPU Temperature</div>
              <div className="text-xs text-gray-500 mt-1">
                Avg: {Math.round(insights.sensor_analysis.temperature_cpu.average)}°C
              </div>
            </div>
          )}

          {/* Fan Speed */}
          {insights.sensor_analysis.fan_speed_rpm && (
            <div className="card text-center">
              <Fan className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {Math.round(insights.sensor_analysis.fan_speed_rpm.current)}
              </div>
              <div className="text-sm text-gray-600">Fan Speed (RPM)</div>
              <div className="text-xs text-gray-500 mt-1">
                Avg: {Math.round(insights.sensor_analysis.fan_speed_rpm.average)}
              </div>
            </div>
          )}

          {/* Power Draw */}
          {insights.sensor_analysis.power_draw_watts && (
            <div className="card text-center">
              <Zap className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {Math.round(insights.sensor_analysis.power_draw_watts.current)}W
              </div>
              <div className="text-sm text-gray-600">Power Draw</div>
              <div className="text-xs text-gray-500 mt-1">
                Avg: {Math.round(insights.sensor_analysis.power_draw_watts.average)}W
              </div>
            </div>
          )}

          {/* Health Index */}
          {insights.sensor_analysis.health_index && (
            <div className="card text-center">
              <Shield className={`h-8 w-8 mx-auto mb-3 ${
                insights.sensor_analysis.health_index.current > 0.8 ? 'text-green-500' : 
                insights.sensor_analysis.health_index.current > 0.6 ? 'text-yellow-500' : 'text-red-500'
              }`} />
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {Math.round(insights.sensor_analysis.health_index.current * 100)}%
              </div>
              <div className="text-sm text-gray-600">Health Index</div>
              <div className="text-xs text-gray-500 mt-1">
                Avg: {Math.round(insights.sensor_analysis.health_index.average * 100)}%
              </div>
            </div>
          )}
        </div>
      )}

      {/* Performance Metrics */}
      {insights?.performance_metrics && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Activity className="h-5 w-5 mr-2" />
            Performance Analysis
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600">Thermal Efficiency</div>
              <div className="text-xl font-bold text-gray-900">
                {insights.performance_metrics.thermal_efficiency?.toFixed(2) || 'N/A'}
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600">Temperature Stability</div>
              <div className="text-xl font-bold text-gray-900">
                {Math.round((insights.performance_metrics.temperature_stability || 0) * 100)}%
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600">Cooling Effectiveness</div>
              <div className={`text-xl font-bold ${
                insights.performance_metrics.cooling_effectiveness === 'good' ? 'text-green-600' : 'text-red-600'
              }`}>
                {insights.performance_metrics.cooling_effectiveness || 'Unknown'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Model Information */}
      {model_info && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Target className="h-5 w-5 mr-2" />
            Model Performance
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-600">Best Model</div>
              <div className="text-lg font-bold text-gray-900">{model_info.best_model}</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-600">R² Score</div>
              <div className={`text-lg font-bold ${model_info.accuracy_achieved ? 'text-green-600' : 'text-yellow-600'}`}>
                {(model_accuracy / 100).toFixed(3)}
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-600">Features Used</div>
              <div className="text-lg font-bold text-gray-900">{model_info.preprocessing_stats?.final_features || 'N/A'}</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-600">Target Achieved</div>
              <div className={`text-lg font-bold ${model_info.accuracy_achieved ? 'text-green-600' : 'text-red-600'}`}>
                {model_info.accuracy_achieved ? '✅ Yes' : '❌ No'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <AlertTriangle className="h-5 w-5 mr-2" />
          AI Recommendations
        </h3>
        <div className="space-y-3">
          {recommendations && recommendations.length > 0 ? (
            recommendations.map((rec, index) => (
              <div key={index} className={`rounded-lg p-3 border ${
                rec.includes('🚨') || rec.includes('URGENT') ? 'bg-red-50 border-red-200' :
                rec.includes('⚠️') || rec.includes('Warning') ? 'bg-yellow-50 border-yellow-200' :
                rec.includes('✅') ? 'bg-green-50 border-green-200' :
                'bg-blue-50 border-blue-200'
              }`}>
                <p className={`text-sm ${
                  rec.includes('🚨') || rec.includes('URGENT') ? 'text-red-800' :
                  rec.includes('⚠️') || rec.includes('Warning') ? 'text-yellow-800' :
                  rec.includes('✅') ? 'text-green-800' :
                  'text-blue-800'
                }`}>
                  {rec}
                </p>
              </div>
            ))
          ) : (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
              <p className="text-sm text-gray-600">No specific recommendations available.</p>
            </div>
          )}
        </div>
      </div>

      {/* Data Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <Clock className="h-8 w-8 text-gray-600 mx-auto mb-3" />
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {data_summary?.total_records || 0}
          </div>
          <div className="text-sm text-gray-600">Data Points</div>
        </div>

        <div className="card text-center">
          <Activity className="h-8 w-8 text-orange-600 mx-auto mb-3" />
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {data_summary?.avg_cpu_temperature ? Math.round(data_summary.avg_cpu_temperature) : 'N/A'}°C
          </div>
          <div className="text-sm text-gray-600">Avg CPU Temp</div>
        </div>

        <div className="card text-center">
          <Fan className="h-8 w-8 text-blue-600 mx-auto mb-3" />
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {data_summary?.avg_fan_speed ? Math.round(data_summary.avg_fan_speed) : 'N/A'}
          </div>
          <div className="text-sm text-gray-600">Avg Fan RPM</div>
        </div>

        <div className="card text-center">
          <Battery className="h-8 w-8 text-green-600 mx-auto mb-3" />
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {data_summary?.current_health_index ? Math.round(data_summary.current_health_index * 100) : 'N/A'}%
          </div>
          <div className="text-sm text-gray-600">Current Health</div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedPredictionResult;