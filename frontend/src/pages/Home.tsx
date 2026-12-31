import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import Hero from '../components/Hero'
import FeedbackForm from '../components/FeedbackForm'
import Testimonials from '../components/Testimonials'
import { Product, Project, Service, Testimonial } from '../types'
import { api } from '../utils/api'
import { productImageUrl } from '../utils/productImage'
import { engineeringServices } from '../data/engineeringServices'
import HomeProjectVisual from '../components/HomeProjectVisual'
import { useCart } from '../contexts/CartContext'
import toast from 'react-hot-toast'
import { fallbackProducts, fallbackProjects, fallbackServices } from '../data/homeFallback'

function SectionTitle({ number, label, title, link, linkText }: {
  number: string; label: string; title: string; link?: string; linkText?: string
}) {
  return <div className="section-title">
    <div><p className="site-eyebrow">{number} / {label}</p><h2>{title}</h2></div>
    {link && <Link className="site-link" to={link}>{linkText} <ArrowUpRight size={17} /></Link>}
  </div>
}

function serviceImage(title: string) {
  const name = title.toLowerCase()
  if (name.includes('vlsi')) return '/images/service-vlsi.jpg'
  if (name.includes('mechanical')) return '/images/service-mechanical.jpg'
  if (name.includes('ai ') || name.includes('automation') || name.includes('machine learning')) return '/images/Ai-ml-image.jpg'
  if (name.includes('iot')) return '/images/esp8266-nodemcu.jpg'
  if (name.includes('pcb')) return '/images/engineering-hero.jpg'
  if (name.includes('antenna') || name.includes('rf ')) return 'https://images.unsplash.com/photo-1504707748692-419802cf939d?w=600&q=80'
  if (name.includes('web') || name.includes('app')) return 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80'
  if (name.includes('component') || name.includes('supply')) return '/images/breadboard.jpg'
  return '/images/engineering-detail.jpg'
}

export default function Home() {
  const [services, setServices] = useState<Service[]>([])
  const [serviceTab, setServiceTab] = useState<'customizable' | 'automation'>('customizable')
  const serviceTabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [productCategory, setProductCategory] = useState<'all' | 'microcontrollers' | 'sensors' | 'prototyping' | 'power'>('all')
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const servicePanelRef = useRef<HTMLDivElement>(null)
  const productPanelRef = useRef<HTMLDivElement>(null)
  const { addToCart, canAddToCart } = useCart()
  const [projects, setProjects] = useState<Project[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const { hash } = useLocation()
  const visibleServices = [...services, ...fallbackServices.filter(fallback => !services.some(service => service.title.toLowerCase() === fallback.title.toLowerCase()))]
  const visibleProducts = [...products, ...fallbackProducts.filter(fallback => !products.some(product => product.name.toLowerCase() === fallback.name.toLowerCase()))]
  const filteredProducts = visibleProducts.filter(product => {
    const category = product.category.toLowerCase()
    if (productCategory === 'all') return true
    if (productCategory === 'prototyping') return category === 'other' || category.includes('prototype')
    if (productCategory === 'power') return category === 'power' || category.includes('power')
    return category === productCategory
  })
  const visibleProjects = [...projects, ...fallbackProjects.filter(fallback => !projects.some(project => project.title.toLowerCase() === fallback.title.toLowerCase()))]
  const homepageServices = [
    ...visibleServices.filter(service =>
      !(/component/i.test(service.title) && /supply|delivery/i.test(service.title)) &&
      !/antenna\s+design.*fabrication/i.test(service.title)
    ),
    ...engineeringServices.filter(featured => !visibleServices.some(service =>
      featured.title === 'VLSI Design' ? /vlsi/i.test(service.title) : /mechanical/i.test(service.title)
    )),
  ].slice(0, 8)
  useEffect(() => {
    if (selectedService) servicePanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [selectedService])
  useEffect(() => {
    if (selectedProduct) productPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [selectedProduct])
  useEffect(() => {
    let active = true
    api.get('/services').then(r => { if (active && Array.isArray(r.data.data)) setServices(r.data.data) }).catch(() => {})
    api.get('/products').then(r => { if (active && Array.isArray(r.data.data)) setProducts(r.data.data) }).catch(() => {})
    api.get('/projects').then(r => { if (active && Array.isArray(r.data.data)) setProjects(r.data.data) }).catch(() => {})
    return () => { active = false }
  }, [])
  useEffect(() => {
    let active = true
    let retryTimer: number | undefined
    const loadTestimonials = () => {
      api.get('/testimonials').then(response => {
        if (!active || !Array.isArray(response.data.data)) return
        setTestimonials(response.data.data)
        if (response.data.data.length && retryTimer !== undefined) window.clearInterval(retryTimer)
      }).catch(() => {})
    }
    retryTimer = window.setInterval(loadTestimonials, 5000)
    loadTestimonials()
    return () => {
      active = false
      if (retryTimer !== undefined) window.clearInterval(retryTimer)
    }
  }, [])
  useEffect(() => {
    if (!hash) return
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [hash])

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.home-experience .site-section'))
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-waiting')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.06 })
    elements.forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add('reveal-waiting')
        observer.observe(element)
      }
    })
    return () => {
      observer.disconnect()
      elements.forEach(element => element.classList.remove('reveal-waiting'))
    }
  }, [])

  return <div className="home-experience">
    <Helmet><title>Eroots Technology | Engineering ideas into reality</title>
      <meta name="description" content="Explore Eroots hardware, embedded systems, software engineering and electronic components." />
      <meta property="og:title" content="Eroots Technology | Engineering ideas into reality" />
      <meta property="og:description" content="Engineering solutions and electronic components for your next project." />
    </Helmet>
    <Hero />
    <section id="services" className="site-section muted-section home-services">
      <div className="site-container">
        <div className="home-services-heading">
          <div><h2>Explore engineering services</h2></div>
          <Link className="home-services-all" to="/services">All services <ArrowUpRight size={16} /></Link>
        </div>
        <div className="home-service-tabs" role="tablist" aria-label="Service divisions">
          {(['customizable', 'automation'] as const).map((tab, index) =>
            <button key={tab} type="button" role="tab" id={`service-tab-${tab}`}
              ref={element => { serviceTabRefs.current[index] = element }}
              aria-selected={serviceTab === tab} aria-controls={`service-panel-${tab}`}
              tabIndex={serviceTab === tab ? 0 : -1}
              onClick={() => { setServiceTab(tab); setSelectedService(null) }}
              onKeyDown={event => {
                if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
                event.preventDefault()
                const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1 - index
                setServiceTab(next === 0 ? 'customizable' : 'automation')
                serviceTabRefs.current[next]?.focus()
              }}>
              {tab === 'customizable' ? 'Engineering Solutions' : 'Automation'}
              <span>{tab === 'customizable' ? homepageServices.length : 'Coming soon'}</span>
            </button>
          )}
        </div>
        <div id="service-panel-customizable" role="tabpanel" aria-labelledby="service-tab-customizable" hidden={serviceTab !== 'customizable'}>
        {selectedService ? <div className="home-expanded-panel" ref={servicePanelRef}>
          <button type="button" className="home-panel-back" onClick={() => setSelectedService(null)}>← All engineering services</button>
          <div className="home-panel-content">
            <img src={serviceImage(selectedService.title)} alt="" />
            <div><h3>{selectedService.title}</h3><p>{selectedService.description}</p>
              <div className="home-service-tags">{(selectedService.features || []).map(feature => <span key={feature}>{feature}</span>)}</div>
              <Link className="home-components-browse" to="/contact">Discuss requirements <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div> : homepageServices.length ? <div className="home-services-grid">{homepageServices.map((service, index) =>
          <article key={service._id || service.title} className="home-service-card">
            <h3><span className="home-service-number">{String(index + 1).padStart(2, '0')} / </span>{service.title}</h3>
            <p>{service.description}</p>
            <img src={serviceImage(service.title)} alt="" loading="lazy" onError={event => {
              if (!event.currentTarget.src.endsWith('/images/engineering-hero.jpg')) event.currentTarget.src = '/images/engineering-hero.jpg'
            }} />
            <div className="home-service-bottom">
              <div className="home-service-tags">{(service.features || []).slice(0, 2).map(feature => <span key={feature}>{feature}</span>)}</div>
              <button type="button" onClick={() => setSelectedService(service)} aria-label={'View ' + service.title}><ArrowUpRight size={16} /></button>
            </div>
          </article>)}</div> : <p className="section-copy">Explore our services for embedded systems, PCB design, IoT and digital development. <Link className="site-link" to="/services">Visit services <ArrowRight size={16} /></Link></p>}
        </div>
        <div id="service-panel-automation" role="tabpanel" aria-labelledby="service-tab-automation" hidden={serviceTab !== 'automation'}>
          <div className="home-automation-notice">
            <Link to="/contact">Get notified <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
    <section id="products" className="site-section home-components">
      <div className="site-container">
        <div className="home-components-heading">
          <div><h2>Electronic components</h2></div>
          <Link className="home-components-browse" to="/store">Browse store <ArrowUpRight size={17} /></Link>
        </div>
        <div className="home-component-filters" role="tablist" aria-label="Filter components">
          {([
            ['all', 'All Components'], ['microcontrollers', 'Microcontrollers'], ['sensors', 'Sensors'], ['prototyping', 'Prototyping'], ['power', 'Power Modules'],
            ] as const).map(([key, label]) => <button type="button" role="tab" aria-selected={productCategory === key} key={key} onClick={() => { setProductCategory(key); setSelectedProduct(null) }}>{label}</button>)}
        </div>
        {selectedProduct ? <div className="home-expanded-panel" ref={productPanelRef}>
          <button type="button" className="home-panel-back" onClick={() => setSelectedProduct(null)}>← All components</button>
          <div className="home-panel-content">
            <img src={productImageUrl(selectedProduct.image)} alt={selectedProduct.name} />
            <div><h3>{selectedProduct.name}</h3><p>{selectedProduct.description}</p>
              <p><strong>From ₹{selectedProduct.price}</strong> · {selectedProduct.stock > 0 ? 'In stock' : 'Check availability'}</p>
              {selectedProduct._id && selectedProduct.stock > 0 && <button type="button" className="home-components-browse"
                disabled={!canAddToCart(selectedProduct._id)} onClick={() => {
                  try { addToCart(selectedProduct); toast.success('Added to cart') }
                  catch { toast.error('Unable to add this product to cart') }
                }}>Add to cart</button>}
            </div>
          </div>
        </div> : filteredProducts.length ? <div className="home-components-grid">{[...filteredProducts].sort((a,b) => Number(b.featured)-Number(a.featured)).slice(0, 3).map(product => {
          const specifications = Object.entries(product.specifications || {}).map(([key, value]) => `${key}: ${value}`)
          const chips = [...specifications, ...(product.features || [])].slice(0, 3)
          return <article className="home-component" key={product._id || product.name}>
            <div className="home-component-photo-frame">
              <div className="home-component-photo"><img src={productImageUrl(product.image)} alt={product.name} loading="lazy" /></div>
              <span className="home-component-badge">{product.category}</span>
              <span className="home-component-stock">{product.featured ? 'Featured' : product.stock > 0 ? 'In stock' : 'Check availability'}</span>
            </div>
            <div className="home-component-info">
              <div className="home-component-specs">{chips.map((chip, index) => <span key={index}>{chip}</span>)}</div>
              <h3>{product.name}</h3>
              <p className="home-component-description">{product.description}</p>
              <div className="home-component-meta">
                {product.rating && <span>★ {product.rating.average.toFixed(1)}{product.rating.count ? ` (${product.rating.count} reviews)` : ''}</span>}
                <span className={product.stock > 0 ? 'in-stock' : ''}>{product.stock > 0 ? 'In stock' : 'Check availability'}</span>
                <strong>From ₹{product.price}</strong>
              </div>
              <button type="button" className="home-component-link" onClick={() => setSelectedProduct(product)}>View product <ArrowUpRight size={16} /></button>
            </div>
          </article>
        })}</div> : <p className="home-components-empty">No components in this category yet. <Link to="/store">Browse the full store <ArrowRight size={16} /></Link></p>}
      </div>
    </section>
    <section id="projects" className="site-section home-projects">
      <div className="site-container">
        <div className="home-projects-heading">
          <div><h2>Engineering in practice.</h2></div>
          <Link className="home-components-browse" to="/projects">View projects <ArrowUpRight size={17} /></Link>
        </div>
        {visibleProjects.length ? <div className="home-projects-grid">{visibleProjects.slice(0, 3).map((project, index) =>
          <article className="home-project" key={project._id || project.title}>
            <HomeProjectVisual project={project} index={index} />
            <p className="home-project-category">{project.category}</p><h3>{project.title}</h3><p className="home-project-description">{project.description}</p>
            {!!project.technologies?.length && <div className="home-project-tags">{project.technologies.map(technology => <span key={technology}>{technology}</span>)}</div>}
            <Link className="home-component-link" to={project._id ? '/projects/' + project._id : '/projects'}>View project <ArrowUpRight size={16} /></Link>
          </article>)}</div> : <Link className="site-link" to="/projects">Explore the portfolio <ArrowRight size={16} /></Link>}
      </div>
    </section>
    {testimonials.length > 0 && <Testimonials testimonials={[...testimonials].sort((left, right) => {
      const priority = (name: string) => name === 'Siddhesh Sonawane' ? 0 : name === 'Pratik Patil' ? 1 : 2
      return priority(left.name) - priority(right.name)
    })} />}
    <FeedbackForm />
  </div>
}
