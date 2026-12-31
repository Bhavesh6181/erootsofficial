import { Product, Project, Service } from '../types'

export const fallbackServices: Service[] = [
  { title: 'Embedded Systems', description: 'Custom embedded solutions for your projects.', icon: '', features: ['Microcontroller Programming', 'Hardware Integration'] },
  { title: 'IoT Solutions', description: 'Connected devices and smart systems.', icon: '', features: ['Sensor Networks', 'Cloud Integration'] },
  { title: 'PCB Design', description: 'Professional circuit board design.', icon: '', features: ['Schematic Design', 'Prototyping'] },
  { title: 'Antenna Design & Simulation', description: 'RF antenna design and simulation for reliable wireless performance.', icon: '', features: ['RF Simulation', 'Prototyping'] },
  { title: 'Web & App Development', description: 'Modern web and mobile applications.', icon: '', features: ['Frontend Development', 'Backend Services'] },
]

export const fallbackProducts: Product[] = [
  { name: 'ESP8266 NodeMCU CP2102 Wi-Fi Development Board', description: 'WiFi-enabled microcontroller board for IoT and home automation projects.', price: 289, category: 'Microcontrollers', image: '/images/esp8266-nodemcu.jpg', stock: 50, featured: true, features: ['Built-in WiFi', '11 Digital I/O pins'], specifications: { 'Operating Voltage': '3.3V', 'WiFi': '802.11 b/g/n' } },
  { name: 'DHT11 Temperature and Humidity Sensor Module', description: 'Digital temperature and humidity sensor for weather and environmental monitoring projects.', price: 96, category: 'Sensors', image: '/images/dht11.jpg', stock: 75, featured: true, features: ['Digital interface', 'Arduino compatible'], specifications: { 'Temperature Range': '0°C to 50°C', 'Operating Voltage': '3.5V - 5.5V' } },
  { name: 'Breadboard - GL-12 840 Points', description: 'Reusable solderless breadboard for prototyping and testing electronic circuits.', price: 160, category: 'Other', image: '/images/breadboard.jpg', stock: 25, featured: false, features: ['840 tie points', 'Reusable prototyping'] },
]

export const fallbackProjects: Project[] = [
  { title: 'Home Automation System', description: 'ESP8266 and Arduino IoT Cloud with gas detection and safety monitoring with real-time alerts.', technologies: ['ESP8266', 'Arduino IoT Cloud', 'Gas Sensors'], category: 'IoT', status: 'completed', featured: true },
  { title: 'Live Bus Tracking System', description: 'ESP32, GPS and Firebase for real-time updates in a user-friendly interface.', technologies: ['ESP32', 'GPS', 'Firebase', 'React Native'], category: 'IoT', status: 'completed', featured: true },
  { title: 'Wearable Patch Antenna', description: 'Textile patch integrated on garments and simulated in Ansys HFSS for wireless operation.', technologies: ['Ansys HFSS', 'Textile Integration', 'RF Design'], category: 'Antenna', status: 'completed', featured: true },
]
