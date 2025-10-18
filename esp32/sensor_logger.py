# ESP32 Sensor Data Logger for Laptop RUL Prediction
# MicroPython script for ESP32 to collect sensor data

import machine
import dht
import time
import json
import network
import urequests
from machine import Pin, ADC, I2C
import math

# Sensor Configuration
DHT_PIN = 4  # DHT22 temperature/humidity sensor
FAN_RPM_PIN = 34  # Analog pin for fan RPM (Hall effect sensor)
VIBRATION_PIN = 35  # Analog pin for vibration sensor
BATTERY_PIN = 36  # Analog pin for battery voltage monitoring

# WiFi Configuration (optional for cloud upload)
WIFI_SSID = "YOUR_WIFI_SSID"
WIFI_PASSWORD = "YOUR_WIFI_PASSWORD"
API_ENDPOINT = "http://your-server.com/api/sensor-data"

class LaptopSensorLogger:
    def __init__(self):
        # Initialize sensors
        self.dht_sensor = dht.DHT22(Pin(DHT_PIN))
        self.fan_rpm_adc = ADC(Pin(FAN_RPM_PIN))
        self.vibration_adc = ADC(Pin(VIBRATION_PIN))
        self.battery_adc = ADC(Pin(BATTERY_PIN))
        
        # Configure ADC
        self.fan_rpm_adc.atten(ADC.ATTN_11DB)  # 0-3.3V range
        self.vibration_adc.atten(ADC.ATTN_11DB)
        self.battery_adc.atten(ADC.ATTN_11DB)
        
        # Data storage
        self.data_buffer = []
        self.sample_count = 0
        
        # Calibration values (adjust based on your sensors)
        self.rpm_calibration = 0.1  # Convert ADC reading to RPM
        self.vibration_baseline = 2048  # Baseline vibration level
        self.battery_voltage_divider = 2.0  # Voltage divider ratio
        
        print("Laptop Sensor Logger initialized")
    
    def connect_wifi(self):
        """Connect to WiFi network"""
        wlan = network.WLAN(network.STA_IF)
        wlan.active(True)
        
        if not wlan.isconnected():
            print(f"Connecting to WiFi: {WIFI_SSID}")
            wlan.connect(WIFI_SSID, WIFI_PASSWORD)
            
            timeout = 10
            while not wlan.isconnected() and timeout > 0:
                time.sleep(1)
                timeout -= 1
            
        if wlan.isconnected():
            print(f"WiFi connected: {wlan.ifconfig()}")
            return True
        else:
            print("WiFi connection failed")
            return False
    
    def read_temperature_humidity(self):
        """Read temperature and humidity from DHT22"""
        try:
            self.dht_sensor.measure()
            temperature_c = self.dht_sensor.temperature()
            humidity = self.dht_sensor.humidity()
            
            # Convert to Kelvin for consistency with dataset
            temperature_k = temperature_c + 273.15
            
            return temperature_k, humidity
        except Exception as e:
            print(f"DHT22 read error: {e}")
            return 298.15, 50.0  # Default values
    
    def read_fan_rpm(self):
        """Read fan RPM from Hall effect sensor"""
        try:
            # Read ADC value multiple times for stability
            readings = []
            for _ in range(10):
                readings.append(self.fan_rpm_adc.read())
                time.sleep_ms(10)
            
            avg_reading = sum(readings) / len(readings)
            
            # Convert ADC reading to RPM (adjust calibration as needed)
            rpm = avg_reading * self.rpm_calibration
            
            # Ensure reasonable RPM range (500-3000 RPM for laptop fans)
            rpm = max(500, min(3000, rpm))
            
            return rpm
        except Exception as e:
            print(f"Fan RPM read error: {e}")
            return 1500  # Default RPM
    
    def read_vibration(self):
        """Read vibration level from accelerometer/vibration sensor"""
        try:
            # Read multiple samples to calculate RMS vibration
            samples = []
            for _ in range(50):
                reading = self.vibration_adc.read()
                samples.append(reading)
                time.sleep_ms(2)
            
            # Calculate RMS deviation from baseline
            rms = 0
            for sample in samples:
                deviation = sample - self.vibration_baseline
                rms += deviation * deviation
            
            rms = math.sqrt(rms / len(samples))
            
            return rms
        except Exception as e:
            print(f"Vibration read error: {e}")
            return 0.0
    
    def read_battery_voltage(self):
        """Read battery voltage"""
        try:
            adc_reading = self.battery_adc.read()
            # Convert ADC reading to voltage (0-4095 -> 0-3.3V)
            voltage = (adc_reading / 4095.0) * 3.3 * self.battery_voltage_divider
            return voltage
        except Exception as e:
            print(f"Battery voltage read error: {e}")
            return 12.0  # Default voltage
    
    def calculate_torque(self, rpm, temperature):
        """Calculate estimated torque based on RPM and temperature"""
        # Simple torque estimation (adjust based on your system)
        base_torque = 40.0  # Base torque in Nm
        
        # Higher RPM typically means higher torque demand
        rpm_factor = rpm / 1500.0
        
        # Higher temperature might indicate higher load
        temp_factor = (temperature - 298.15) / 10.0 + 1.0
        
        torque = base_torque * rpm_factor * temp_factor
        
        # Ensure reasonable torque range
        torque = max(20.0, min(80.0, torque))
        
        return torque
    
    def calculate_wear(self):
        """Calculate cumulative wear time"""
        # Simple wear calculation based on operating time
        # In real implementation, this would be more sophisticated
        wear_minutes = self.sample_count * 0.1  # 0.1 minutes per sample
        return wear_minutes
    
    def collect_sensor_data(self):
        """Collect all sensor readings"""
        print("Collecting sensor data...")
        
        # Read all sensors
        air_temp, humidity = self.read_temperature_humidity()
        fan_rpm = self.read_fan_rpm()
        vibration = self.read_vibration()
        battery_voltage = self.read_battery_voltage()
        
        # Calculate derived values
        # Process temperature is typically higher than air temperature
        process_temp = air_temp + 5.0 + (vibration * 0.01)  # Add heat from vibration
        
        torque = self.calculate_torque(fan_rpm, process_temp)
        wear = self.calculate_wear()
        
        # Determine equipment type based on performance characteristics
        if fan_rpm > 2000 and process_temp > 310:
            equipment_type = "H"  # High performance
        elif fan_rpm > 1600 or process_temp > 305:
            equipment_type = "M"  # Medium performance
        else:
            equipment_type = "L"  # Low performance
        
        # Create data record
        data_record = {
            "timestamp": time.time(),
            "Type": equipment_type,
            "Air temperature [K]": round(air_temp, 1),
            "Process temperature [K]": round(process_temp, 1),
            "Rotational speed [rpm]": round(fan_rpm, 0),
            "Torque [Nm]": round(torque, 1),
            "Tool wear [min]": round(wear, 1),
            "Humidity [%]": round(humidity, 1),
            "Vibration [RMS]": round(vibration, 2),
            "Battery [V]": round(battery_voltage, 2)
        }
        
        self.sample_count += 1
        return data_record
    
    def save_to_csv(self, data_record, filename="laptop_sensor_data.csv"):
        """Save data record to CSV file"""
        try:
            # Check if file exists to write header
            file_exists = False
            try:
                with open(filename, 'r') as f:
                    file_exists = True
            except:
                pass
            
            # Write data to CSV
            with open(filename, 'a') as f:
                if not file_exists:
                    # Write CSV header
                    header = "Type,Air temperature [K],Process temperature [K],Rotational speed [rpm],Torque [Nm],Tool wear [min],Humidity [%],Vibration [RMS],Battery [V]\n"
                    f.write(header)
                
                # Write data row
                row = f"{data_record['Type']},{data_record['Air temperature [K]']},{data_record['Process temperature [K]']},{data_record['Rotational speed [rpm]']},{data_record['Torque [Nm]']},{data_record['Tool wear [min]']},{data_record['Humidity [%]']},{data_record['Vibration [RMS]']},{data_record['Battery [V]']}\n"
                f.write(row)
                
            print(f"Data saved to {filename}")
            return True
            
        except Exception as e:
            print(f"Error saving to CSV: {e}")
            return False
    
    def upload_to_cloud(self, data_record):
        """Upload data to cloud API (optional)"""
        try:
            headers = {'Content-Type': 'application/json'}
            response = urequests.post(API_ENDPOINT, 
                                    data=json.dumps(data_record), 
                                    headers=headers)
            
            if response.status_code == 200:
                print("Data uploaded to cloud")
                return True
            else:
                print(f"Cloud upload failed: {response.status_code}")
                return False
                
        except Exception as e:
            print(f"Cloud upload error: {e}")
            return False
    
    def run_continuous_logging(self, interval_seconds=30):
        """Run continuous sensor logging"""
        print(f"Starting continuous logging (interval: {interval_seconds}s)")
        print("Press Ctrl+C to stop")
        
        try:
            while True:
                # Collect sensor data
                data = self.collect_sensor_data()
                
                # Print current readings
                print(f"Sample {self.sample_count}:")
                print(f"  Temperature: {data['Air temperature [K]'] - 273.15:.1f}°C")
                print(f"  RPM: {data['Rotational speed [rpm]']}")
                print(f"  Torque: {data['Torque [Nm]']:.1f} Nm")
                print(f"  Wear: {data['Tool wear [min]']:.1f} min")
                print(f"  Vibration: {data['Vibration [RMS]']:.2f}")
                print(f"  Battery: {data['Battery [V]']:.1f}V")
                print()
                
                # Save to local CSV
                self.save_to_csv(data)
                
                # Optional: Upload to cloud
                # self.upload_to_cloud(data)
                
                # Wait for next sample
                time.sleep(interval_seconds)
                
        except KeyboardInterrupt:
            print("\nLogging stopped by user")
        except Exception as e:
            print(f"Logging error: {e}")

# Main execution
def main():
    # Create sensor logger instance
    logger = LaptopSensorLogger()
    
    # Optional: Connect to WiFi for cloud upload
    # logger.connect_wifi()
    
    # Start continuous logging (sample every 30 seconds)
    logger.run_continuous_logging(interval_seconds=30)

if __name__ == "__main__":
    main()

# Alternative: Single sample collection
def collect_single_sample():
    """Collect a single sensor sample (useful for testing)"""
    logger = LaptopSensorLogger()
    data = logger.collect_sensor_data()
    
    print("Single sample collected:")
    for key, value in data.items():
        print(f"  {key}: {value}")
    
    logger.save_to_csv(data)
    return data

# Uncomment to run single sample collection instead
# collect_single_sample()