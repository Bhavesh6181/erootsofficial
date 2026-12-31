import { Link } from 'react-router-dom'
import { Instagram, Linkedin } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  return <footer className="site-footer">
    <div className="site-container">
      <div className="footer-columns">
        <div className="footer-identity"><Link to="/" aria-label="Eroots Technology home"><Logo /></Link>
          <p>Next-Gen Automation: Intelligent Control and Security for Villas, Private Properties, Homes, Buildings, Offices and Shop</p>
        </div>
        <div><h2>Explore</h2><Link to="/about">About Eroots</Link><Link to="/services">Services</Link><Link to="/projects">Projects</Link><Link to="/store">Products</Link></div>
        <div><h2>Customer</h2><Link to="/contact">Contact</Link><Link to="/cart">Shopping cart</Link><Link to="/my-orders">My orders</Link><Link to="/admin">Admin login</Link></div>
        <div><h2>Support</h2><span>Help Center</span><span>Privacy Policy</span><span>Terms of Service</span><Link to="/faq">FAQ</Link></div>
        <div><h2>Get in touch</h2><p>Pune, Maharashtra, India</p><a href="mailto:info@erootstech.com">info@erootstech.com</a><a href="tel:+917350059825">+91 7350059825</a>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/company/eroots-technology/" target="_blank" rel="noreferrer"><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
            <a href="https://www.instagram.com/eroots_technology/" target="_blank" rel="noreferrer"><Instagram size={16} aria-hidden="true" /> Instagram</a>
            <a href="https://wa.me/917350059825" target="_blank" rel="noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.3-4.7A8.5 8.5 0 1 1 20.5 11.8Z" /><path d="M9 8c.3-.3.7-.3.9.1l.9 1.8c.1.3 0 .5-.3.8l-.5.5c.6 1.2 1.5 2.1 2.8 2.7l.5-.6c.3-.3.5-.4.8-.2l1.8.9c.4.2.4.6.1.9-.5.7-1.2 1-2 1-2.9-.4-5.9-3.3-6.2-6.1 0-.7.6-1.4.7-1.8Z" /></svg> WhatsApp
            </a>
            <a href="https://x.com/ErootsTech" target="_blank" rel="noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-5-7.5L5.4 22H2.2l7.3-8.5L1.8 2h6.5l4.6 6.9L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" /></svg> X
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Eroots Technology. All rights reserved.</span></div>
    </div>
  </footer>
}
