import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function AboutSection() {
  return <section id="about" className="site-section about-section">
    <div className="site-container about-layout">
      <div><h2>Engineering across <em>hardware</em> and <em>software.</em></h2>
        <p className="section-copy">Eroots Technology brings together embedded development, electronic components and digital solutions to help turn project requirements into working systems.</p>
        <Link className="site-link about-contact-link" to="/contact">Discuss your requirements <ArrowUpRight size={17} /></Link>
      </div>
      <figure className="about-visual"><img src="/images/engineering-detail.jpg" alt="Engineer reviewing technical drawings at a workbench" loading="lazy" /><figcaption>Engineering in focus</figcaption></figure>
    </div>
  </section>
}
