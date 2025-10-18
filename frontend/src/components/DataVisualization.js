import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { TrendingUp, Thermometer, Gauge, Wrench } from 'lucide-react';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const DataVisualization = ({ insights, dataSummary }) => {
    if (!insights || !insights.time_series) {
        return (
            <div className="card text-center py-8">
                <p className="text-gray-500">No visualization data available</p>
            </div>
        );
    }

    const { time_series, sensor_analysis, performance_metrics, health_indicators } = insights;

    // Extract sensor data safely
    const tempCpu = sensor_analysis?.temperature_cpu || {};
    const fanSpeed = sensor_analysis?.fan_speed_rpm || {};
    const powerDraw = sensor_analysis?.power_draw_watts || {};
    const healthIndex = sensor_analysis?.health_index || {};

    // Create health indicators if not provided by backend
    const healthIndicatorsData = health_indicators || {
        temperature_health: Math.round((1 - Math.max(0, (tempCpu.average || 0) - 70) / 30) * 100),
        fan_stability: Math.round((fanSpeed.average || 0) / 50),
        power_health: Math.round((1 - (powerDraw.average || 0) / 100) * 100),
        battery_health: Math.round((sensor_analysis?.battery_voltage?.average || 11) / 12 * 100),
        environmental_health: Math.round((healthIndex.average || 0) * 100)
    };

    // Temperature Chart Data
    const temperatureData = {
        labels: time_series.timestamps,
        datasets: [
            {
                label: 'CPU Temperature (°C)',
                data: time_series.cpu_temperature,
                borderColor: 'rgb(239, 68, 68)',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                tension: 0.4,
            },
            {
                label: 'Body Temperature (°C)',
                data: time_series.body_temperature,
                borderColor: 'rgb(59, 130, 246)',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
            },
        ],
    };

    // Fan Speed Chart Data
    const fanData = {
        labels: time_series.timestamps,
        datasets: [
            {
                label: 'Fan Speed (RPM)',
                data: time_series.fan_speed,
                backgroundColor: 'rgba(34, 197, 94, 0.8)',
                borderColor: 'rgb(34, 197, 94)',
                borderWidth: 1,
            },
        ],
    };

    // Power and Health Data
    const powerData = {
        labels: time_series.timestamps,
        datasets: [
            {
                label: 'Power Draw (W)',
                data: time_series.power_draw,
                borderColor: 'rgb(245, 158, 11)',
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
                fill: true,
                tension: 0.4,
            },
        ],
    };

    const healthData = {
        labels: time_series.timestamps,
        datasets: [
            {
                label: 'Health Index',
                data: time_series.health_index,
                borderColor: 'rgb(168, 85, 247)',
                backgroundColor: 'rgba(168, 85, 247, 0.1)',
                fill: true,
                tension: 0.4,
            },
        ],
    };

    // Health Indicators Doughnut Chart
    const healthDoughnutData = {
        labels: ['Temperature', 'Fan', 'Power', 'Battery', 'Environment'],
        datasets: [
            {
                data: [
                    healthIndicatorsData.temperature_health || 0,
                    healthIndicatorsData.fan_stability || 0,
                    healthIndicatorsData.power_health || 0,
                    healthIndicatorsData.battery_health || 0,
                    healthIndicatorsData.environmental_health || 0,
                ],
                backgroundColor: [
                    'rgba(239, 68, 68, 0.8)',
                    'rgba(34, 197, 94, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(168, 85, 247, 0.8)',
                ],
                borderColor: [
                    'rgb(239, 68, 68)',
                    'rgb(34, 197, 94)',
                    'rgb(245, 158, 11)',
                    'rgb(59, 130, 246)',
                    'rgb(168, 85, 247)',
                ],
                borderWidth: 2,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
            },
        },
        scales: {
            y: {
                beginAtZero: false,
            },
        },
    };

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
            },
        },
    };

    const getTrendIcon = (trend) => {
        switch (trend) {
            case 'increasing':
                return <TrendingUp className="h-4 w-4 text-red-500" />;
            case 'decreasing':
                return <TrendingUp className="h-4 w-4 text-green-500 transform rotate-180" />;
            default:
                return <TrendingUp className="h-4 w-4 text-gray-500 transform rotate-90" />;
        }
    };

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Data Analysis</h2>
                <p className="text-gray-600">Sensor trends and health indicators</p>
            </div>

            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="card text-center">
                    <Thermometer className="h-8 w-8 text-red-500 mx-auto mb-3" />
                    <div className="text-lg font-semibold text-gray-900 mb-1">
                        {Math.round(tempCpu.average || 0)}°C
                    </div>
                    <div className="text-sm text-gray-600 mb-2">Avg CPU Temp</div>
                    <div className="flex items-center justify-center space-x-1">
                        {getTrendIcon(tempCpu.trend)}
                        <span className="text-xs text-gray-500 capitalize">
                            {tempCpu.trend || 'stable'}
                        </span>
                    </div>
                </div>

                <div className="card text-center">
                    <Gauge className="h-8 w-8 text-green-500 mx-auto mb-3" />
                    <div className="text-lg font-semibold text-gray-900 mb-1">
                        {Math.round(fanSpeed.average || 0)}
                    </div>
                    <div className="text-sm text-gray-600 mb-2">Avg Fan RPM</div>
                    <div className="flex items-center justify-center space-x-1">
                        {getTrendIcon(fanSpeed.trend)}
                        <span className="text-xs text-gray-500 capitalize">
                            {fanSpeed.trend || 'stable'}
                        </span>
                    </div>
                </div>

                <div className="card text-center">
                    <Wrench className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
                    <div className="text-lg font-semibold text-gray-900 mb-1">
                        {Math.round(powerDraw.average || 0)}W
                    </div>
                    <div className="text-sm text-gray-600 mb-2">Avg Power Draw</div>
                    <div className="flex items-center justify-center space-x-1">
                        {getTrendIcon(powerDraw.trend)}
                        <span className="text-xs text-gray-500 capitalize">
                            {powerDraw.trend || 'stable'}
                        </span>
                    </div>
                </div>

                <div className="card text-center">
                    <div className="text-2xl mb-3">💚</div>
                    <div className="text-lg font-semibold text-gray-900 mb-1">
                        {Math.round((healthIndex.average || 0) * 100)}%
                    </div>
                    <div className="text-sm text-gray-600">Overall Health</div>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Temperature Chart */}
                <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Temperature Trends
                    </h3>
                    <div className="h-64">
                        <Line data={temperatureData} options={chartOptions} />
                    </div>
                </div>

                {/* Fan Speed Chart */}
                <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Fan Speed
                    </h3>
                    <div className="h-64">
                        <Bar data={fanData} options={chartOptions} />
                    </div>
                </div>

                {/* Power Draw Chart */}
                <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Power Consumption
                    </h3>
                    <div className="h-64">
                        <Line data={powerData} options={chartOptions} />
                    </div>
                </div>

                {/* Health Index Chart */}
                <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Health Index Trend
                    </h3>
                    <div className="h-64">
                        <Line data={healthData} options={chartOptions} />
                    </div>
                </div>

                {/* Health Indicators Breakdown */}
                <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Health Component Breakdown
                    </h3>
                    <div className="h-64">
                        <Doughnut data={healthDoughnutData} options={doughnutOptions} />
                    </div>
                </div>
            </div>

            {/* Detailed Analysis */}
            <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Detailed Analysis
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-medium text-gray-900 mb-2">Temperature Analysis</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                                <li>• Average CPU temperature: {Math.round(tempCpu.average || 0)}°C</li>
                                <li>• Average body temperature: {Math.round(sensor_analysis?.temperature_body?.average || 0)}°C</li>
                                <li>• Temperature differential: {Math.round((tempCpu.average || 0) - (sensor_analysis?.temperature_body?.average || 0))}°C</li>
                                <li>• CPU temp trend: {tempCpu.trend || 'stable'}</li>
                                <li>• Max CPU temperature: {Math.round(tempCpu.max || 0)}°C</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-medium text-gray-900 mb-2">Performance Metrics</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                                <li>• Thermal efficiency: {(performance_metrics?.thermal_efficiency || 0).toFixed(2)}</li>
                                <li>• Max fan speed: {Math.round(fanSpeed.max || 0)} RPM</li>
                                <li>• Min fan speed: {Math.round(fanSpeed.min || 0)} RPM</li>
                                <li>• Fan trend: {fanSpeed.trend || 'stable'}</li>
                                <li>• Average power: {Math.round(powerDraw.average || 0)}W</li>
                            </ul>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <h4 className="font-medium text-gray-900 mb-2">Environmental Analysis</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                                <li>• Average humidity: {Math.round(sensor_analysis?.humidity?.average || 0)}%</li>
                                <li>• Dust level: {Math.round(sensor_analysis?.dust_level?.average || 0)}</li>
                                <li>• Acoustic level: {Math.round(sensor_analysis?.acoustic_level_db?.average || 0)} dB</li>
                                <li>• Vibration level: {(sensor_analysis?.vibration_level?.average || 0).toFixed(2)}</li>
                                <li>• Humidity trend: {sensor_analysis?.humidity?.trend || 'stable'}</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-medium text-gray-900 mb-2">Usage & Health Scores</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                                <li>• Total usage: {Math.round(sensor_analysis?.usage_hours?.average || 0)} hours</li>
                                <li>• Current health index: {((healthIndex.current || 0) * 100).toFixed(1)}%</li>
                                <li>• Health trend: {healthIndex.trend || 'stable'}</li>
                                <li>• Temperature stability: {Math.round((performance_metrics?.temperature_stability || 0) * 100)}%</li>
                                <li>• Overall health: {Math.round((healthIndex.average || 0) * 100)}%</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DataVisualization;