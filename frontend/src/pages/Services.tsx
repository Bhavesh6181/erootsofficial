import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Workflow } from 'lucide-react'
import { serviceCatalog } from '../data/serviceCatalog'
import { serviceDivisions } from '../data/serviceDivisions'

export default function Services() {
  const { hash } = useLocation()
  const navigate = useNavigate()
  const automation = hash === '#automation'
  const services = automation ? serviceDivisions.find(division => division.id === 'automation')!.services : serviceCatalog

  return (
    <section className="services-directory">
      <div className="services-directory-inner">
        <header className="services-directory-heading">
          <h1>Our <em>engineering services</em></h1>
          <p>End-to-end capabilities across hardware, embedded systems, connected devices, and digital development.</p>
        </header>
        <div className="services-directory-filters" aria-label="Service divisions">
          <button type="button" aria-pressed={!automation} onClick={() => navigate('/services', { replace: true })}>
            Engineering Solutions <span>{serviceCatalog.length}</span>
          </button>
          <button type="button" aria-pressed={automation} onClick={() => navigate('/services#automation', { replace: true })}>
            Automation <span>{serviceDivisions.find(division => division.id === 'automation')!.services.length}</span>
          </button>
        </div>
        <div className="services-directory-grid">
          {services.map((service, index) => (
            <article className="services-directory-card" key={service.slug}>
              <h2><span>{String(index + 1).padStart(2, '0')} / </span>{service.title}</h2>
              <p>{service.description}</p>
              <img src={service.image} alt="" loading={index < 3 ? 'eager' : 'lazy'} />
              <div className="services-directory-card-footer">
                <div>{service.features.map(feature => <span key={feature}>{feature}</span>)}</div>
                <Link to={`/services/${service.slug}`} aria-label={`View ${service.title}`}><ArrowUpRight size={15} /></Link>
              </div>
            </article>
          ))}
          <article className="services-directory-cta">
            <Workflow size={24} strokeWidth={1.5} aria-hidden="true" />
            <h2>Need a Custom Solution?</h2>
            <p>Have a unique engineering requirement? Let’s scope, prototype, and build your custom system together.</p>
            <Link to="/contact">Request a Project <ArrowUpRight size={15} /></Link>
          </article>
        </div>
      </div>
    </section>
  )
}
