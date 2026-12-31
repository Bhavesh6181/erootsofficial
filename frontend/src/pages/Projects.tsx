import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import HomeProjectVisual from '../components/HomeProjectVisual'
import React, { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Project } from '../types'
import { api } from '../utils/api'
import { canUseDemoFallbacks } from '../utils/runtime'

const demoProjects: Project[] = [
  {
    title: 'Home Automation System',
    description: 'ESP8266 + Arduino IoT Cloud with real-time alerts and safety monitoring.',
    technologies: ['ESP8266', 'Arduino IoT Cloud', 'Gas Sensors'],
    category: 'IoT',
    status: 'completed',
  },
  {
    title: 'Live Bus Tracking System',
    description: 'ESP32 + GPS + Firebase stack for live location visibility and route awareness.',
    technologies: ['ESP32', 'GPS', 'Firebase'],
    category: 'IoT',
    status: 'completed',
  },
  {
    title: 'Wearable Patch Antenna',
    description: 'Textile antenna design and RF simulation for wearable applications.',
    technologies: ['Ansys HFSS', 'Textile Integration', 'RF Design'],
    category: 'Antenna',
    status: 'completed',
  },
]

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.get('/projects')
        setProjects(response.data.data)
        setLoadError(null)
      } catch (error) {
        console.error('Error fetching projects:')

        if (canUseDemoFallbacks) {
          setProjects(demoProjects)
          setLoadError(null)
        } else {
          setProjects([])
          setLoadError('Projects are currently unavailable. Please contact us for recent work samples.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading projects...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>Projects - Eroots Technology</title>
        <meta
          name="description"
          content="Explore engineering projects across IoT, RF, embedded systems, and applied product development."
        />
      </Helmet>

      <section className="home-projects projects-directory">
        <div className="site-container">
          <header className="home-projects-heading">
            <h1>Engineering in practice.</h1>
          </header>
          {projects.length === 0 ? (
            <p>{loadError || 'Please contact us directly for recent work samples and case studies.'}</p>
          ) : <>
            <div className="home-projects-grid">
              {projects.map((project, index) => <article className="home-project" key={project._id || project.title}>
                <HomeProjectVisual project={project} index={index} preferReference />
                <p className="home-project-category">{project.category}</p>
                <h2>{project.title}</h2>
                <p className="home-project-description">{project.description}</p>
                {!!project.technologies?.length && <div className="home-project-tags">{project.technologies.map(technology => <span key={technology}>{technology}</span>)}</div>}
                {project._id
                  ? <Link className="home-component-link" to={'/projects/' + project._id}>View project <ArrowUpRight size={16} /></Link>
                  : <Link className="home-component-link" to="/contact">Discuss project <ArrowUpRight size={16} /></Link>}
              </article>)}
            </div>
          </>}
        </div>
      </section>
    </>
  )
}

export default Projects
