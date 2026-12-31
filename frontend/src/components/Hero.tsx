import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Hero.css'

export default function Hero() {
  return (
    <section className="er-landing-hero" aria-labelledby="hero-heading">
      <img className="er-landing-image" src="/images/engineering-hero.jpg" alt="" {...{ fetchpriority: 'high' }} />
      <div className="er-landing-wash" aria-hidden="true" />
      <div className="er-landing-content">
        <h1 id="hero-heading">Automate Your Property<br />with us.</h1>
        <p className="er-landing-description">Next-Gen Automation: Intelligent Control and Security for Villas, Private Properties, Homes, Buildings, Offices and Shop</p>
        <div className="er-landing-actions">
          <Link className="er-landing-primary" to="/services">Explore services <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link className="er-landing-secondary" to="/contact">Start a project <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}
