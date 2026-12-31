import { Service } from '../types'

export type ServiceCategory = 'hardware' | 'software' | 'rf'
export type CatalogService = Service & { slug: string; image: string; categories: ServiceCategory[] }

export const serviceCatalog: CatalogService[] = [
  {
    slug: 'mechanical-engineering', title: 'Mechanical Engineering', image: '/images/service-mechanical.jpg',
    description: 'Custom mechanical design with 3D CAD modeling, component and assembly design, and prototype planning.',
    icon: '', features: ['3D CAD Modeling', 'Prototyping'], categories: ['hardware'],
  },
  {
    slug: 'ai-ml-automation', title: 'AI & ML Automation Systems', image: '/images/Ai-ml-image.jpg',
    description: 'Intelligent systems using machine learning, computer vision and predictive analytics.',
    icon: '', features: ['Computer Vision', 'Predictive Analytics'], categories: ['software'],
  },
  {
    slug: 'web-app-development', title: 'Web & App Development', image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=700&q=85',
    description: 'Modern web applications, IoT control dashboards and responsive mobile interfaces.',
    icon: '', features: ['Frontend Development', 'Backend Services'], categories: ['software'],
  },
  {
    slug: 'iot-solutions', title: 'IoT Solutions', image: '/images/esp8266-nodemcu.jpg',
    description: 'Connected devices, smart sensor networks and cloud telemetry integration.',
    icon: '', features: ['Sensor Networks', 'Cloud Integration'], categories: ['hardware', 'rf'],
  },
  {
    slug: 'pcb-design', title: 'PCB Design', image: '/images/engineering-hero.jpg',
    description: 'Circuit board design, schematic capture and layout optimization for custom hardware.',
    icon: '', features: ['Schematic Design', 'Layout Optimization'], categories: ['hardware'],
  },
  {
    slug: 'embedded-systems', title: 'Embedded Systems', image: '/images/engineering-detail.jpg',
    description: 'Custom firmware, microcontroller programming and real-time hardware integration.',
    icon: '', features: ['Microcontroller Programming', 'Hardware Integration'], categories: ['hardware'],
  },
  {
    slug: 'antenna-design-simulation', title: 'Antenna Design & Simulation', image: '/images/project-antenna-reference.png',
    description: 'RF antenna design and simulation for wireless systems that need reliable signal performance.',
    icon: '', features: ['RF Simulation', 'Prototyping'], categories: ['rf'],
  },
  {
    slug: 'vlsi-design', title: 'VLSI Design', image: '/images/service-vlsi.jpg',
    description: 'Digital integrated circuit design, including RTL development, functional verification and design analysis.',
    icon: '', features: ['RTL Design', 'Functional Verification'], categories: ['hardware'],
  },
]
