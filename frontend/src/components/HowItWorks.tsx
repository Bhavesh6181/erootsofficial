import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Radar, Cpu, Rocket, TestTube2, 
  CheckCircle2, Terminal, AlertTriangle, ShieldCheck, 
  Activity, ArrowRight, Zap, RefreshCw
} from 'lucide-react'

interface Step {
  number: string
  title: string
  subtitle: string
  description: string
  icon: React.ComponentType<any>
  outcomes: string[]
  accentColor: string
}

const steps: Step[] = [
  {
    number: '01',
    title: 'Component Sourcing',
    subtitle: 'Global supply chain & quality assurance',
    description: 'We source certified hardware components directly from authorized suppliers with rigorous inspection checks, avoiding delays and counterfeit parts.',
    icon: Radar,
    outcomes: ['Authorized distributors only', 'Counterfeit prevention inspection', 'In-stock inventory validation'],
    accentColor: 'from-blue-500 to-sky-400'
  },
  {
    number: '02',
    title: 'Design & Prototyping',
    subtitle: 'Schematic, layout & RF simulation',
    description: 'From schematic capture to manufacturable multi-layer PCB design and RF simulation. We run virtual design checks before spinning physical prototypes.',
    icon: Cpu,
    outcomes: ['Multi-layer PCB design', '3D enclosure clearance checks', 'RF antenna matching & tuning'],
    accentColor: 'from-purple-500 to-indigo-400'
  },
  {
    number: '03',
    title: 'Build & Assembly',
    subtitle: 'Precision soldering & firmware flash',
    description: 'Manual prototype assembly and automated pick-and-place integration. Followed by flashing optimized embedded C/C++ firmware with multi-stage bootloaders.',
    icon: Rocket,
    outcomes: ['IPC-A-610 soldering standards', 'Bootloader & RTOS configuration', 'Hardware-level debugging (JTAG)'],
    accentColor: 'from-emerald-500 to-teal-400'
  },
  {
    number: '04',
    title: 'Testing & Delivery',
    subtitle: 'Rigorous validation & validation reports',
    description: 'We run real-time hardware-in-the-loop (HIL) testing, power consumption analysis, and RF validation. You receive complete design source files and test reports.',
    icon: TestTube2,
    outcomes: ['Thermal profile characterization', 'Power profiling (uA resolution)', 'Complete design package handoff'],
    accentColor: 'from-rose-500 to-pink-400'
  }
]

// Visual simulations for each step
const SourcingSimulation = () => {
  const [items, setItems] = useState([
    { name: 'ESP32-S3-WROOM', category: 'MCU', status: 'VERIFYING', progress: 20 },
    { name: 'MPU6050', category: 'Sensor', status: 'PENDING', progress: 0 },
    { name: 'LDO Regulator 3.3V', category: 'Power', status: 'PENDING', progress: 0 },
  ])

  useEffect(() => {
    const timer = setInterval(() => {
      setItems((prev) => {
        let updated = false
        const next = prev.map((item) => {
          if (updated) return item
          if (item.status === 'VERIFYING') {
            if (item.progress >= 100) {
              updated = true
              return { ...item, status: 'PASSED', progress: 100 }
            } else {
              updated = true
              return { ...item, progress: item.progress + 20 }
            }
          }
          if (item.status === 'PENDING') {
            updated = true
            return { ...item, status: 'VERIFYING', progress: 20 }
          }
          return item
        })
        // Reset if all are PASSED
        if (next.every((item) => item.status === 'PASSED')) {
          return [
            { name: 'ESP32-S3-WROOM', category: 'MCU', status: 'VERIFYING', progress: 20 },
            { name: 'MPU6050', category: 'Sensor', status: 'PENDING', progress: 0 },
            { name: 'LDO Regulator 3.3V', category: 'Power', status: 'PENDING', progress: 0 },
          ]
        }
        return next
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex flex-col gap-4 font-mono text-xs text-gray-700 bg-slate-950 p-5 rounded-2xl border border-slate-800 shadow-inner h-[280px]">
      <div className="flex justify-between items-center border-b border-slate-800 pb-2">
        <span className="text-blue-400 flex items-center gap-1.5">
          <Radar className="w-3.5 h-3.5 animate-spin" /> Supply-Chain Check
        </span>
        <span className="text-slate-500">v1.0.4</span>
      </div>
      <div className="flex flex-col gap-3 mt-1.5 flex-1">
        {items.map((item, idx) => (
          <div key={idx} className="flex flex-col gap-1.5 bg-slate-900/60 p-2.5 rounded-lg border border-slate-900">
            <div className="flex justify-between items-center">
              <span className="text-gray-200 font-semibold">{item.name}</span>
              <span className={`px-2 py-0.5 rounded text-[10px] ${
                item.status === 'PASSED' ? 'bg-emerald-500/10 text-emerald-400' :
                item.status === 'VERIFYING' ? 'bg-blue-500/10 text-blue-400 animate-pulse' :
                'bg-slate-800 text-slate-400'
              }`}>{item.status}</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-blue-500 h-full transition-all duration-300" 
                style={{ width: `${item.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const PrototypingSimulation = () => {
  const [signalCount, setSignalCount] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSignalCount((c) => (c + 1) % 4)
    }, 1500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative flex flex-col items-center justify-center bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-inner h-[280px] overflow-hidden">
      {/* Interactive PCB Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
      
      <div className="relative z-10 w-full flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 border border-purple-500/30 bg-purple-500/5 px-3 py-1.5 rounded-full text-xs text-purple-300 font-mono">
          <Cpu className="w-4 h-4 text-purple-400 animate-pulse" />
          <span>Routing Layer: L2 (Internal)</span>
        </div>

        {/* Mock PCB Drawing */}
        <div className="w-48 h-32 rounded-xl border border-slate-800 bg-slate-900/80 p-4 relative flex items-center justify-center">
          {/* Schematic Nodes */}
          <div className="absolute left-4 top-4 w-4 h-4 rounded bg-purple-500/20 border border-purple-500 flex items-center justify-center text-[8px] font-mono text-purple-300 font-bold">U1</div>
          <div className="absolute right-4 top-4 w-3 h-3 rounded-full bg-indigo-500/20 border border-indigo-500" />
          <div className="absolute left-6 bottom-4 w-3 h-3 rounded-full bg-indigo-500/20 border border-indigo-500" />
          <div className="absolute right-4 bottom-4 w-4 h-4 rounded bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-[8px] font-mono text-emerald-300 font-bold">J1</div>

          {/* Animated Paths */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 192 128">
            {/* Path 1 */}
            <path d="M 28 28 L 96 28 L 96 64 L 160 108" fill="none" stroke="#6366f1" strokeWidth="2" strokeDasharray="4 4" opacity="0.4" />
            <motion.path 
              d="M 28 28 L 96 28 L 96 64 L 160 108" 
              fill="none" 
              stroke="#a855f7" 
              strokeWidth="2.5" 
              initial={{ pathLength: 0 }}
              animate={{ pathLength: signalCount === 0 || signalCount === 2 ? 1 : 0 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            />

            {/* Path 2 */}
            <path d="M 160 18 L 120 18 L 120 80 L 32 108" fill="none" stroke="#475569" strokeWidth="1.5" />
            <motion.path 
              d="M 160 18 L 120 18 L 120 80 L 32 108" 
              fill="none" 
              stroke="#38bdf8" 
              strokeWidth="2" 
              initial={{ pathLength: 0 }}
              animate={{ pathLength: signalCount === 1 || signalCount === 3 ? 1 : 0 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            />
          </svg>
          <span className="text-[10px] font-mono text-slate-500 mt-16">PCB Signal Tracing</span>
        </div>
      </div>
    </div>
  )
}

const AssemblySimulation = () => {
  const [logs, setLogs] = useState<string[]>([])
  const terminalContainerRef = useRef<HTMLDivElement>(null)

  const messages = [
    'Initializing compiler...',
    'Found target: ESP32-S3 (Xtensa LX7)',
    'Compiling main.cpp [==========] 100%',
    'Linking target binary: build/firmware.bin',
    'Writing flash memory at 0x1000...',
    'Writing flash memory at 0x8000...',
    'Flashing complete. Resetting chip...',
    '--- Booting Device ---',
    '[OK] RTOS Scheduler Started',
    '[OK] Network connection established',
    '[OK] Peripheral initializations complete',
    'Firmware running smoothly.'
  ]

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      setLogs((prev) => [...prev, messages[index]])
      index++
      if (index >= messages.length) {
        clearInterval(interval)
        setTimeout(() => {
          setLogs([])
        }, 3000)
      }
    }, 700)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const container = terminalContainerRef.current
    if (container) {
      container.scrollTop = container.scrollHeight
    }
  }, [logs])

  return (
    <div className="flex flex-col gap-2 font-mono text-[10px] text-emerald-400 bg-slate-950 p-4 rounded-2xl border border-slate-800 shadow-inner h-[280px] overflow-hidden">
      <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-1">
        <span className="text-gray-400 flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-emerald-500" /> flash_tool.sh
        </span>
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
      </div>
      <div ref={terminalContainerRef} className="flex-1 overflow-y-auto flex flex-col gap-1 pr-1">
        {logs.map((log, idx) => (
          <div key={idx} className="leading-5">
            <span className="text-emerald-600 mr-1.5">$</span>
            {log}
          </div>
        ))}
      </div>
    </div>
  )
}

const TestingSimulation = () => {
  const [power, setPower] = useState(12.2)
  const [rf, setRf] = useState(94)

  useEffect(() => {
    const timer = setInterval(() => {
      setPower((p) => +(p + (Math.random() * 0.4 - 0.2)).toFixed(2))
      setRf((r) => Math.min(100, Math.max(88, r + Math.floor(Math.random() * 4 - 2))))
    }, 800)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex flex-col gap-4 font-mono text-xs text-gray-400 bg-slate-950 p-5 rounded-2xl border border-slate-800 shadow-inner h-[280px]">
      <div className="flex justify-between items-center border-b border-slate-800 pb-2">
        <span className="text-rose-400 flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 animate-pulse" /> HIL Telemetry
        </span>
        <span className="text-slate-500">Live feed</span>
      </div>
      
      <div className="flex flex-col gap-4 flex-1 justify-center">
        {/* Test Row 1 */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-gray-300">
            <span>Power Consumption</span>
            <span className="text-emerald-400 font-bold">{power} mW</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[45%]" />
            </div>
            <span className="text-[10px] text-emerald-500">PASS</span>
          </div>
        </div>

        {/* Test Row 2 */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-gray-300">
            <span>RF RSSI Signal</span>
            <span className="text-blue-400 font-bold">-{rf} dBm</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full" style={{ width: `${rf}%` }} />
            </div>
            <span className="text-[10px] text-blue-500">EXCELLENT</span>
          </div>
        </div>

        {/* Test Row 3 */}
        <div className="flex items-center justify-between border-t border-slate-900 pt-3 mt-1 bg-slate-900/30 p-2.5 rounded-lg">
          <span className="text-gray-300 flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-500" /> QC Status</span>
          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">READY FOR DELIVERY</span>
        </div>
      </div>
    </div>
  )
}

const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0)
  const autoPlayRef = useRef<boolean>(true)

  // Autoplay step changes unless user interacts
  useEffect(() => {
    const timer = setInterval(() => {
      if (autoPlayRef.current) {
        setActiveStep((curr) => (curr + 1) % steps.length)
      }
    }, 9000)
    return () => clearInterval(timer)
  }, [])

  const handleStepClick = (idx: number) => {
    autoPlayRef.current = false
    setActiveStep(idx)
  }

  const ActiveIcon = steps[activeStep].icon

  return (
    <section id="process" className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-12 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-50/60 blur-3xl opacity-60" />
      </div>

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-blue-700 shadow-sm">
            Our Lifecycle
          </span>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            How We Build Systems
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-500 sm:text-lg">
            A comprehensive, transparent engineering lifecycle designed to turn ambitious concepts into reliable hardware and web products.
          </p>
        </div>

        {/* Split Screen Stepper */}
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 items-stretch">
            
            {/* Stepper Timeline List (Left) */}
            <div className="lg:col-span-5 flex flex-col justify-center gap-4">
              {steps.map((step, idx) => {
                const isActive = idx === activeStep
                const StepIcon = step.icon

                return (
                  <button
                    key={step.number}
                    onClick={() => handleStepClick(idx)}
                    className={`group text-left p-5 rounded-2xl border transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-blue-500/20 ${
                      isActive 
                        ? 'bg-slate-50 border-gray-200 shadow-sm' 
                        : 'bg-white/40 border-transparent hover:bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Left timeline bar and icon */}
                      <div className="flex flex-col items-center shrink-0 mt-0.5">
                        <div className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 ${
                          isActive 
                            ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' 
                            : 'bg-slate-100 text-gray-400 group-hover:bg-slate-200/70 group-hover:text-gray-600'
                        }`}>
                          <StepIcon className="h-5.5 w-5.5" />
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className={`text-[11px] font-bold uppercase tracking-[0.2em] ${
                            isActive ? 'text-blue-600' : 'text-gray-400'
                          }`}>{step.number}</span>
                          <span className="h-px w-6 bg-gray-200" />
                          <span className="text-xs text-gray-400 font-medium">{step.subtitle}</span>
                        </div>
                        <h3 className={`text-lg font-bold transition-colors duration-200 ${
                          isActive ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-700'
                        }`}>{step.title}</h3>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Stepper Detail View (Right) */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-gray-100 bg-slate-50/50 p-6 md:p-8 backdrop-blur shadow-[0_12px_40px_rgba(0,0,0,0.02)] min-h-[460px]">
              
              {/* Simulation/Visual Preview Container */}
              <div className="flex-1 flex flex-col justify-center rounded-2xl bg-white p-1 shadow-sm border border-gray-100/50 overflow-hidden mb-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="w-full"
                  >
                    {activeStep === 0 && <SourcingSimulation />}
                    {activeStep === 1 && <PrototypingSimulation />}
                    {activeStep === 2 && <AssemblySimulation />}
                    {activeStep === 3 && <TestingSimulation />}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Text detail */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <span className="h-5 w-1 rounded bg-blue-600" />
                  <h4 className="text-md font-bold text-gray-900">{steps[activeStep].subtitle}</h4>
                </div>
                
                <p className="text-sm leading-relaxed text-gray-600">
                  {steps[activeStep].description}
                </p>

                {/* Outcome chips */}
                <div className="mt-2 flex flex-col gap-2">
                  <span className="text-[10px] uppercase font-bold tracking-[0.1em] text-gray-400">Deliverables</span>
                  <div className="flex flex-wrap gap-2">
                    {steps[activeStep].outcomes.map((outcome, idx) => (
                      <span 
                        key={idx} 
                        className="inline-flex items-center gap-1.5 bg-blue-50/60 border border-blue-100/40 text-blue-700 text-xs px-3 py-1 rounded-full font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        {outcome}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Bottom Action */}
          <div className="mt-14 flex justify-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 focus-ring"
            >
              Start a Project
              <ArrowRight className="h-4.5 w-4.5" />
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}

export default HowItWorks