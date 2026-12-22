import { Link } from 'react-router-dom'
import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Project } from '../types'
import { Zap, Sparkles, FolderOpen, ArrowUpRight } from 'lucide-react'

interface ProjectsProps {
  projects: Project[]
  hideHeader?: boolean
}

const getStatusStyles = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'
    case 'in-progress':
      return 'bg-blue-500/10 text-blue-600 border-blue-500/20'
    case 'planned':
      return 'bg-amber-500/10 text-amber-600 border-amber-500/20'
    default:
      return 'bg-slate-500/10 text-slate-600 border-slate-500/20'
  }
}

// Fallback high-resolution images for project categories if missing from database
const getProjectFallbackImage = (category: string) => {
  const cat = category.toLowerCase()
  if (cat.includes('iot')) {
    return 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80' // Smart circuits
  }
  if (cat.includes('antenna') || cat.includes('rf') || cat.includes('wireless')) {
    return 'https://images.unsplash.com/photo-1504707748692-419802cf939d?w=800&q=80' // Satellite/RF waves
  }
  if (cat.includes('embedded') || cat.includes('pcb') || cat.includes('mcu')) {
    return 'https://images.unsplash.com/photo-1601132359864-c974e79890ac?w=800&q=80' // Soldered microcontroller board
  }
  return 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&q=80' // Abstract engineering blueprint
}

const Projects: React.FC<ProjectsProps> = ({ projects, hideHeader }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all')

  // Dynamically extract categories from incoming projects
  const categories = useMemo(() => {
    const list = new Set<string>()
    projects.forEach((proj) => {
      if (proj.category) list.add(proj.category)
    })
    return ['all', ...Array.from(list)]
  }, [projects])

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects
    return projects.filter((proj) => proj.category === activeFilter)
  }, [projects, activeFilter])

  return (
    <section id="projects" className="relative bg-white py-20 sm:py-24 lg:py-28 overflow-hidden">
      {/* Background visual cues */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-slate-50 blur-3xl" />
      </div>

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        {!hideHeader && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-blue-700 shadow-sm">
              Our Portfolio
            </span>
            <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
              Featured Projects
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-500 sm:text-lg max-w-3xl mx-auto">
              Explore our engineering builds spanning IoT architecture, RF antenna design, embedded firmware, and custom product releases.
            </p>
          </motion.div>
        )}

        {/* Dynamic Category Tabs */}
        {categories.length > 2 && (
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {categories.map((cat) => {
              const isActive = activeFilter === cat
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider border transition-all duration-300 focus-ring touch-target ${
                    isActive
                      ? 'bg-gray-900 border-gray-900 text-white shadow-md'
                      : 'bg-white border-gray-200 text-gray-500 hover:bg-slate-50 hover:border-gray-300'
                  }`}
                >
                  {cat === 'all' ? 'All Builds' : cat}
                </button>
              )
            })}
          </div>
        )}

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const projectImage = project.image || getProjectFallbackImage(project.category)

              return (
                <motion.article
                  key={project._id || index}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] border border-gray-100 bg-slate-50/40 p-5 md:p-6 shadow-sm hover:shadow-xl hover:bg-white hover:border-blue-500/10 transition-all duration-300"
                >
                  {/* Media Wrapper */}
                  <div className="relative overflow-hidden h-[240px] rounded-[2rem] mb-6 shadow-inner bg-slate-900">
                    <img 
                      src={projectImage} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 group-hover:opacity-90"
                      loading="lazy"
                    />
                    
                    {/* Status Pill overlay */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className={`inline-flex items-center rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md bg-white/90 shadow-sm ${getStatusStyles(project.status)}`}>
                        {project.status.replace('-', ' ')}
                      </span>
                    </div>

                    {/* Category Label overlay */}
                    <div className="absolute top-4 right-4 z-10">
                      <span className="inline-flex items-center rounded-full border border-white/20 bg-slate-950/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Title & Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 mb-3">
                        {project.title}
                      </h3>
                      
                      <p className="text-sm leading-relaxed text-gray-500 mb-6 font-normal">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech & Action */}
                    <div className="mt-auto">
                      {project.technologies && project.technologies.length > 0 && (
                        <div className="mb-6 border-t border-gray-100 pt-4">
                          <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-1.5">
                            <Zap className="w-3.5 h-3.5 text-blue-500" /> Tech Stack
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech, techIndex) => (
                              <span
                                key={techIndex}
                                className="bg-white border border-gray-200/60 text-slate-600 text-[10px] font-mono px-2.5 py-1 rounded"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* CTA Action */}
                      {project._id && <Link to={`/projects/${project._id}`} className="mr-4 text-xs font-bold text-blue-600 hover:underline">View details</Link>}
                      <a
                        href="/contact"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-blue-700 transition-colors group/link"
                      >
                        Start Similar Build
                        <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-300" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}

export default Projects
