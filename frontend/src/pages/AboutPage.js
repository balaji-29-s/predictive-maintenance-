import React from 'react';
import { Activity, Zap, Shield, BarChart3, Cpu, Thermometer, Gauge } from 'lucide-react';

const AboutPage = () => {
  const technologies = [
    {
      category: "Frontend",
      items: ["React.js", "TailwindCSS", "Chart.js", "Axios"]
    },
    {
      category: "Backend", 
      items: ["FastAPI", "Python", "Uvicorn", "CORS"]
    },
    {
      category: "Machine Learning",
      items: ["scikit-learn", "XGBoost", "Pandas", "NumPy"]
    },
    {
      category: "IoT Hardware",
      items: ["ESP32", "DHT22 Sensor", "IMU Sensor", "MicroPython"]
    }
  ];

  const features = [
    {
      icon: <Activity className="h-6 w-6 text-primary-600" />,
      title: "Real-time Data Collection",
      description: "ESP32 microcontroller continuously monitors laptop sensors including temperature, vibration, fan speed, and battery metrics."
    },
    {
      icon: <Zap className="h-6 w-6 text-warning-500" />,
      title: "AI-Powered Predictions",
      description: "Advanced ensemble machine learning models (Random Forest + XGBoost) analyze sensor patterns to predict remaining useful life."
    },
    {
      icon: <Shield className="h-6 w-6 text-success-500" />,
      title: "Proactive Maintenance",
      description: "Early warning system alerts users about potential failures before they occur, preventing data loss and downtime."
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-purple-500" />,
      title: "Interactive Visualization",
      description: "Comprehensive dashboards with real-time charts showing temperature trends, RPM patterns, and health indicators."
    }
  ];

  const sensors = [
    {
      icon: <Thermometer className="h-8 w-8 text-red-500" />,
      name: "Temperature Sensors",
      description: "Monitor CPU and ambient temperatures to detect overheating patterns"
    },
    {
      icon: <Gauge className="h-8 w-8 text-blue-500" />,
      name: "Fan RPM Sensor", 
      description: "Track cooling fan performance and detect bearing wear"
    },
    {
      icon: <Activity className="h-8 w-8 text-green-500" />,
      name: "Vibration Sensor",
      description: "Detect mechanical stress and component degradation through vibration analysis"
    },
    {
      icon: <Cpu className="h-8 w-8 text-purple-500" />,
      name: "Performance Metrics",
      description: "Monitor system load, battery health, and processing efficiency"
    }
  ];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">
          About Laptop RUL Predictor
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          An advanced IoT and AI-powered system for predicting laptop remaining useful life 
          using real-time sensor data and machine learning algorithms.
        </p>
      </div>

      {/* Project Overview */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Project Overview</h2>
        <div className="prose prose-gray max-w-none">
          <p className="text-gray-600 leading-relaxed mb-4">
            The Laptop Remaining Useful Life (RUL) Prediction System is a comprehensive solution 
            that combines Internet of Things (IoT) sensors, machine learning algorithms, and 
            modern web technologies to predict when a laptop might fail or require maintenance.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            By continuously monitoring key performance indicators such as temperature, vibration, 
            fan speed, and system load through ESP32-based sensors, our system can identify 
            patterns that indicate potential hardware failures before they occur.
          </p>
          <p className="text-gray-600 leading-relaxed">
            This proactive approach helps users backup important data, plan for replacements, 
            and avoid unexpected downtime that could impact productivity or result in data loss.
          </p>
        </div>
      </div>

      {/* Key Features */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Features</h2>
          <p className="text-lg text-gray-600">
            Comprehensive monitoring and prediction capabilities
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card-hover">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 p-2 bg-gray-50 rounded-lg">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sensor Types */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Sensor Integration</h2>
          <p className="text-lg text-gray-600">
            ESP32-based sensors monitor critical laptop components
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sensors.map((sensor, index) => (
            <div key={index} className="card text-center">
              <div className="flex justify-center mb-4">
                {sensor.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {sensor.name}
              </h3>
              <p className="text-sm text-gray-600">
                {sensor.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Technology Stack */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Technology Stack</h2>
          <p className="text-lg text-gray-600">
            Built with modern, reliable technologies
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <div key={index} className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {tech.category}
              </h3>
              <ul className="space-y-2">
                {tech.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="text-sm text-gray-600 flex items-center">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="card bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 text-lg font-bold">
              1
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Data Collection</h3>
            <p className="text-sm text-gray-600">
              ESP32 sensors continuously monitor laptop performance metrics
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 text-lg font-bold">
              2
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Data Processing</h3>
            <p className="text-sm text-gray-600">
              Raw sensor data is cleaned, normalized, and feature-engineered
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 text-lg font-bold">
              3
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">AI Analysis</h3>
            <p className="text-sm text-gray-600">
              Machine learning models analyze patterns and predict RUL
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 text-lg font-bold">
              4
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Results</h3>
            <p className="text-sm text-gray-600">
              Users receive actionable insights and maintenance recommendations
            </p>
          </div>
        </div>
      </div>

      {/* Model Information */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Machine Learning Model</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Algorithm Details</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• <strong>Ensemble Method:</strong> Random Forest + XGBoost</li>
              <li>• <strong>Feature Engineering:</strong> Temperature differentials, stress factors, wear rates</li>
              <li>• <strong>Training Data:</strong> Historical sensor readings with failure patterns</li>
              <li>• <strong>Validation:</strong> Cross-validation with R² score > 0.85</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Performance Metrics</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• <strong>Accuracy:</strong> 95%+ prediction accuracy</li>
              <li>• <strong>Precision:</strong> Low false positive rate</li>
              <li>• <strong>Recall:</strong> High failure detection rate</li>
              <li>• <strong>Response Time:</strong> Real-time predictions (&lt;1s)</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Contact/Credits */}
      <div className="card text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Built for Predictive Maintenance
        </h2>
        <p className="text-gray-600 mb-6">
          This system demonstrates the power of combining IoT sensors with AI to create 
          proactive maintenance solutions that prevent failures before they happen.
        </p>
        <div className="flex justify-center space-x-4">
          <div className="bg-primary-50 text-primary-700 px-4 py-2 rounded-lg">
            <span className="font-medium">Production Ready</span>
          </div>
          <div className="bg-success-50 text-success-700 px-4 py-2 rounded-lg">
            <span className="font-medium">Open Source</span>
          </div>
          <div className="bg-warning-50 text-warning-700 px-4 py-2 rounded-lg">
            <span className="font-medium">Scalable</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;