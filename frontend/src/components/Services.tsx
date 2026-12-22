import { Link } from 'react-router-dom'
import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Brain, Truck, Globe, Wifi, Layers, Radio, Cpu, 
  ArrowRight, Shield, Zap, Sparkles 
} from 'lucide-react'
import { Service } from '../types'

interface ServicesProps {
  services?: Service[]
  hideHeader?: boolean
}

interface StackService {
  id?: string
  eyebrow: string
  title: string
  description: string
  chips: string[]
  image: string
  category: 'hardware' | 'software' | 'connectivity'
  gridSpanClass: string // Custom Bento Grid spans
}

const staticServices: StackService[] = [
  {
    eyebrow: 'Intelligence Layer',
    title: 'AI & ML Automation',
    description: 'We build intelligent pipelines that turn raw sensor or business data into automated decisions — from anomaly detection to predictive maintenance.',
    chips: ['Predictive Models', 'Sensor Analytics', 'NLP Integration'],
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
    category: 'software',
    gridSpanClass: 'md:col-span-2 md:row-span-1'
  },
  {
    eyebrow: 'Hardware Supply',
    title: 'Components Supply & Delivery',
    description: 'Genuine components sourced and delivered fast — so your builds never stall waiting on parts.',
    chips: ['ESP32 / Arduino', 'Sensors & Modules', 'Fast Delivery'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80',
    category: 'hardware',
    gridSpanClass: 'md:col-span-1 md:row-span-1'
  },
  {
    eyebrow: 'Digital Products',
    title: 'Web & App Development',
    description: 'Full-stack web and mobile apps built for real users — clean UI, solid backend, deployed and maintained.',
    chips: ['React / Next.js', 'REST APIs', 'Mobile Apps'],
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80',
    category: 'software',
    gridSpanClass: 'md:col-span-1 md:row-span-1'
  },
  {
    eyebrow: 'IoT & Connectivity',
    title: 'IoT Solutions',
    description: 'End-to-end IoT systems — from firmware on the device to a live dashboard you can monitor from anywhere.',
    chips: ['MQTT / WiFi', 'Cloud Integration', 'Real-time Data'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    category: 'connectivity',
    gridSpanClass: 'md:col-span-1 md:row-span-1'
  },
  {
    eyebrow: 'Systems Engineering',
    title: 'Embedded Systems',
    description: 'Custom firmware and embedded software for microcontrollers — reliable, optimized, and production-ready.',
    chips: ['MCU Coding', 'RTOS Scheduling', 'Peripherals'],
    image: 'https://images.unsplash.com/photo-1591238372238-cf9c8b446def?w=600&q=80',
    category: 'hardware',
    gridSpanClass: 'md:col-span-1 md:row-span-1'
  },
  {
    eyebrow: 'Hardware Design',
    title: 'PCB Design & Layout',
    description: 'From schematic to tested prototype — we design compact, manufacturable PCBs for your product or project.',
    chips: ['Schematic Design', 'Layout Optimization', 'Prototyping'],
    image: 'https://images.unsplash.com/photo-1601132359864-c974e79890ac?w=600&q=80',
    category: 'hardware',
    gridSpanClass: 'md:col-span-2 md:row-span-1'
  },
  {
    eyebrow: 'RF Engineering',
    title: 'Antenna Design & Simulation',
    description: 'Custom RF antenna design and simulation for wireless products that need reliable signal performance.',
    chips: ['RF Simulation', 'Prototyping', 'Validation'],
    image: 'https://images.unsplash.com/photo-1504707748692-419802cf939d?w=600&q=80',
    category: 'connectivity',
    gridSpanClass: 'md:col-span-1 md:row-span-1'
  }
]

const getServiceIcon = (title: string) => {
  const t = title.toLowerCase()
  if (t.includes('ai') || t.includes('automation') || t.includes('ml')) return Brain
  if (t.includes('supply') || t.includes('delivery') || t.includes('component')) return Truck
  if (t.includes('web') || t.includes('app') || t.includes('development')) return Globe
  if (t.includes('iot') || t.includes('connectivity')) return Wifi
  if (t.includes('pcb') || t.includes('board') || t.includes('layout')) return Layers
  if (t.includes('antenna') || t.includes('rf') || t.includes('simulation')) return Radio
  return Cpu
}

const Services: React.FC<ServicesProps> = ({ services: propsServices, hideHeader }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'hardware' | 'software' | 'connectivity'>('all')

  const filterTabs = [
    { id: 'all', label: 'All Services', icon: Sparkles },
    { id: 'hardware', label: 'Hardware & PCBs', icon: Cpu },
    { id: 'software', label: 'Software & AI', icon: Brain },
    { id: 'connectivity', label: 'RF & IoT', icon: Wifi }
  ] as const

  // Format incoming dynamic backend services if available, fallback to static layout
  const activeServices = useMemo(() => {
    if (propsServices && propsServices.length > 0) {
      return propsServices.map((service, index) => {
        const matchedStatic = staticServices.find(
          (s) => s.title.toLowerCase() === service.title.toLowerCase()
        )
        const category = matchedStatic?.category || (
          service.title.toLowerCase().includes('web') || service.title.toLowerCase().includes('ai') ? 'software' :
          service.title.toLowerCase().includes('iot') || service.title.toLowerCase().includes('antenna') ? 'connectivity' : 'hardware'
        )
        const gridSpanClass = matchedStatic?.gridSpanClass || (
          index % 5 === 0 ? 'md:col-span-2' : 'md:col-span-1'
        )

        return {
          id: service._id,
          eyebrow: matchedStatic?.eyebrow || 'Engineering Service',
          title: service.title,
          description: service.description,
          chips: service.features || [],
          image: matchedStatic?.image || staticServices[index % staticServices.length].image,
          category,
          gridSpanClass
        }
      })
    }
    return staticServices
  }, [propsServices])

  const filteredServices = useMemo(() => {
    if (activeCategory === 'all') return activeServices
    return activeServices.filter((s) => s.category === activeCategory)
  }, [activeServices, activeCategory])

  return (
    <section id="services" className="relative bg-slate-50 py-20 sm:py-24 lg:py-28 overflow-hidden">
      {/* Background visual cues */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/4 top-1/3 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/3 h-96 w-96 rounded-full bg-indigo-100/30 blur-3xl" />
      </div>

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        {!hideHeader && (
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-blue-700 shadow-sm">
              What We Build
            </span>
            <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
              Our Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
              From essential components to complete automated hardware, PCB, and full-stack software products.
            </p>
          </div>
        )}

        {/* Filter Navigation Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {filterTabs.map((tab) => {
            const TabIcon = tab.icon
            const isTabActive = activeCategory === tab.id

            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide border transition-all duration-300 focus-ring touch-target ${
                  isTabActive
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/15'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                <TabIcon className={`w-4 h-4 ${isTabActive ? 'text-white' : 'text-gray-400'}`} />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Bento Grid Layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              const Icon = getServiceIcon(service.title)
              
              return (
                <motion.div
                  key={service.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-gray-200 bg-white/70 backdrop-blur-md p-6 sm:p-8 shadow-sm hover:shadow-xl hover:border-blue-500/20 transition-all duration-300 ${service.gridSpanClass}`}
                >
                  {/* Visual Background Glow */}
                  <div className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-blue-500/5 blur-2xl group-hover:bg-blue-500/10 transition-colors duration-500 pointer-events-none" />

                  {/* Card Content Top */}
                  <div>
                    {/* Header bar */}
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 group-hover:scale-105 transition-transform duration-300">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        {service.eyebrow}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900 group-hover:text-blue-600 transition-colors duration-200 mb-3">
                      {service.title}
                    </h3>
                    
                    <p className="text-sm leading-relaxed text-gray-500 mb-6 font-normal">
                      {service.description}
                    </p>
                  </div>

                  {/* Card Content Bottom */}
                  <div className="mt-auto">
                    {/* Chip labels */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {service.chips.map((chip) => (
                        <span
                          key={chip}
                          className="bg-slate-100/80 border border-slate-200/50 text-slate-600 text-[10px] font-semibold px-2.5 py-1 rounded-full"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    {/* Action link */}
                    {service.id && <Link to={`/services/${service.id}`} className="mr-4 text-xs font-bold text-blue-600 hover:underline">View details</Link>}
                    <a
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      Get a Quote
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
                    </a>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}

export default Services
