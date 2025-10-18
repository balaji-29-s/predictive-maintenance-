import { Link } from 'react-router-dom';
import { Upload, Activity, Zap, Shield, BarChart3, Clock } from 'lucide-react';

const HomePage = () => {
    const features = [
        {
            icon: <Activity className="h-8 w-8 text-primary-600" />,
            title: "Real-time Monitoring",
            description: "Monitor laptop health with ESP32 sensor data including temperature, vibration, and performance metrics."
        },
        {
            icon: <Zap className="h-8 w-8 text-yellow-500" />,
            title: "AI-Powered Predictions",
            description: "Advanced machine learning models predict remaining useful life with high accuracy using ensemble methods."
        },
        {
            icon: <Shield className="h-8 w-8 text-green-500" />,
            title: "Proactive Maintenance",
            description: "Get early warnings about potential failures to prevent unexpected downtime and data loss."
        },
        {
            icon: <BarChart3 className="h-8 w-8 text-purple-500" />,
            title: "Data Visualization",
            description: "Interactive charts and dashboards provide insights into sensor trends and health patterns."
        }
    ];

    return (
        <div className="space-y-12">
            {/* Hero Section */}
            <div className="text-center space-y-6">
                <div className="animate-fade-in">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
                        Predict Your Laptop's
                        <span className="text-primary-600 block">Remaining Life</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Advanced AI-powered system that analyzes ESP32 sensor data to predict
                        your laptop's remaining useful life and prevent unexpected failures.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
                    <Link
                        to="/upload"
                        className="btn-primary flex items-center space-x-2 px-8 py-3 text-lg"
                    >
                        <Upload className="h-5 w-5" />
                        <span>Upload Sensor Data</span>
                    </Link>
                    <Link
                        to="/about"
                        className="btn-secondary flex items-center space-x-2 px-8 py-3 text-lg"
                    >
                        <Activity className="h-5 w-5" />
                        <span>Learn More</span>
                    </Link>
                </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in">
                <div className="card text-center">
                    <div className="text-3xl font-bold text-primary-600 mb-2">95%</div>
                    <div className="text-gray-600">Prediction Accuracy</div>
                </div>
                <div className="card text-center">
                    <div className="text-3xl font-bold text-success-600 mb-2">24/7</div>
                    <div className="text-gray-600">Continuous Monitoring</div>
                </div>
                <div className="card text-center">
                    <div className="text-3xl font-bold text-warning-600 mb-2">Early</div>
                    <div className="text-gray-600">Failure Detection</div>
                </div>
            </div>

            {/* Features Section */}
            <div className="space-y-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Why Choose Our RUL Predictor?
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Our system combines IoT sensors, machine learning, and intuitive visualization
                        to provide comprehensive laptop health monitoring.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="card-hover animate-fade-in">
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0">
                                    {feature.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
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

            {/* How It Works Section */}
            <div className="space-y-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        How It Works
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="text-center space-y-4">
                        <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                            <Activity className="h-8 w-8 text-primary-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900">1. Collect Data</h3>
                        <p className="text-sm text-gray-600">ESP32 sensors monitor temperature, vibration, and performance</p>
                    </div>

                    <div className="text-center space-y-4">
                        <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                            <Upload className="h-8 w-8 text-primary-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900">2. Upload CSV</h3>
                        <p className="text-sm text-gray-600">Upload sensor data through our intuitive web interface</p>
                    </div>

                    <div className="text-center space-y-4">
                        <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                            <Zap className="h-8 w-8 text-primary-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900">3. AI Analysis</h3>
                        <p className="text-sm text-gray-600">Machine learning models analyze patterns and predict RUL</p>
                    </div>

                    <div className="text-center space-y-4">
                        <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                            <Clock className="h-8 w-8 text-primary-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900">4. Get Results</h3>
                        <p className="text-sm text-gray-600">Receive detailed predictions and health status</p>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="card bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Ready to Monitor Your Laptop's Health?
                </h2>
                <p className="text-gray-600 mb-6">
                    Start predicting your laptop's remaining useful life today with our advanced AI system.
                </p>
                <Link
                    to="/upload"
                    className="btn-primary inline-flex items-center space-x-2 px-6 py-3"
                >
                    <Upload className="h-5 w-5" />
                    <span>Get Started Now</span>
                </Link>
            </div>
        </div>
    );
};

export default HomePage;