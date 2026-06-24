import React from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Instagram, MessageCircle } from 'lucide-react'
import Logo from './Logo'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()
  const location = useLocation()
  const navigate = useNavigate()

  const handleNavClick = (href: string) => {
    if (href.startsWith('/#')) {
      // Handle hash navigation
      const hash = href.slice(1) // Remove the #
      
      if (location.pathname === '/') {
        // If we're already on home page, just scroll to section
        setTimeout(() => {
          const element = document.getElementById(hash)
          if (element) {
            const navbarHeight = 80 // Fixed navbar height
            const elementPosition = element.offsetTop
            const offsetPosition = elementPosition - navbarHeight
            
            
            window.scrollTo({
              top: Math.max(0, offsetPosition),
              behavior: 'smooth'
            })
          }
        }, 50)
      } else {
        // If we're on a different page, navigate to home first, then scroll
        navigate('/')
        setTimeout(() => {
          const element = document.getElementById(hash)
          if (element) {
            const navbarHeight = 80 // Fixed navbar height
            const elementPosition = element.offsetTop
            const offsetPosition = elementPosition - navbarHeight
            
            
            window.scrollTo({
              top: Math.max(0, offsetPosition),
              behavior: 'smooth'
            })
          }
        }, 200)
      }
    } else {
      // Handle regular navigation
      navigate(href)
    }
  }

  const footerLinks = {
    services: [
      { name: 'Embedded Systems', href: '/#services' },
      { name: 'IoT Development', href: '/#services' },
      { name: 'PCB Design', href: '/#services' },
      { name: 'Antenna Design', href: '/#services' },
      { name: 'Web & App Development', href: '/#services' },
    ],
    company: [
      { name: 'About Us', href: '/#about' },
      { name: 'Our Projects', href: '/#projects' },
      { name: 'Contact', href: '/#contact' },
      { name: 'Store', href: '/store' },
    ],
    support: [
      { name: 'Help Center', href: '/#help' },
      { name: 'Privacy Policy', href: '/#privacy' },
      { name: 'Terms of Service', href: '/#terms' },
      { name: 'FAQ', href: '/#faq' },
    ],
  }

  const socialLinks = [
    { name: 'WhatsApp', icon: MessageCircle, href: 'https://wa.me/917350059825' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/company/eroots-technology/' },
    { name: 'Twitter', icon: Twitter, href: 'https://x.com/ErootsTech' },
    { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/eroots_technology/' },
  ]

  return (
    <footer className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white border-t border-white/5">
      <div className="container-custom">
        <div className="py-16">
          
          {/* 1. Glassmorphic Start a Project CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="bg-gradient-to-r from-slate-900/85 to-slate-950/85 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 flex flex-col lg:flex-row justify-between items-center gap-8 mb-16 shadow-[0_12px_40px_rgba(0,0,0,0.4)] relative overflow-hidden group"
          >
            {/* Ambient background glow */}
            <div className="absolute -right-24 -top-24 w-72 h-72 bg-primary-600/10 rounded-full blur-[100px] pointer-events-none transition-all duration-700 group-hover:bg-primary-600/15" />
            <div className="absolute -left-24 -bottom-24 w-72 h-72 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 max-w-2xl text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">
                Let's build something <span className="text-gradient">exceptional</span> together
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Have a concept for a custom PCB, IoT system, embedded device, or full-stack software? 
                Our engineering studio has the expertise to design, simulate, and manufacture it.
              </p>
            </div>

            <div className="relative z-10 flex-shrink-0">
              <motion.button
                onClick={() => handleNavClick('/#contact')}
                className="bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold px-8 py-4 rounded-xl shadow-[0_8px_20px_rgba(37,99,235,0.25)] flex items-center justify-center hover:from-primary-600 hover:to-primary-750 transition-all text-sm sm:text-base border border-white/10"
                whileHover={{ scale: 1.04, y: -2, boxShadow: '0 12px 25px rgba(37,99,235,0.45)' }}
                whileTap={{ scale: 0.96 }}
              >
                Start Your Project
              </motion.button>
            </div>
          </motion.div>

          {/* 2. Main Sitemap Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1"
            >
              <Link to="/" className="mb-5 block w-fit">
                <Logo size="lg" />
              </Link>
              <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                Smart Systems. Smarter Engineering. Designing and deploying premium hardware, firmware, 
                and software solutions for global creators.
              </p>
              <div className="space-y-3.5 text-sm">
                <div className="flex items-center text-slate-300">
                  <MapPin className="w-5 h-5 mr-3 text-primary-400 flex-shrink-0" />
                  <span>Pune, Maharashtra, India</span>
                </div>
                <div className="flex items-center text-slate-300">
                  <Phone className="w-5 h-5 mr-3 text-primary-400 flex-shrink-0" />
                  <a href="tel:+917350059825" className="hover:text-primary-400 transition-colors">
                    +91 7350059825
                  </a>
                </div>
                <div className="flex items-center text-slate-300">
                  <Mail className="w-5 h-5 mr-3 text-primary-400 flex-shrink-0" />
                  <a href="mailto:eroots2025@gmail.com" className="hover:text-primary-400 transition-colors">
                    eroots2025@gmail.com
                  </a>
                </div>
                <div className="flex items-center text-slate-300">
                  <Instagram className="w-5 h-5 mr-3 text-primary-400 flex-shrink-0" />
                  <a href="https://www.instagram.com/eroots_technology/" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition-colors">
                    @eroots_technology
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Services Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Services</h3>
              <ul className="space-y-3 text-sm">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    {link.href.startsWith('/#') ? (
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault()
                          handleNavClick(link.href)
                        }}
                        className="group flex items-center text-slate-400 hover:text-primary-450 transition-colors duration-300"
                      >
                        <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">
                          {link.name}
                        </span>
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        className="group flex items-center text-slate-400 hover:text-primary-450 transition-colors duration-300"
                      >
                        <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">
                          {link.name}
                        </span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Company Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Company</h3>
              <ul className="space-y-3 text-sm">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    {link.href.startsWith('/#') ? (
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault()
                          handleNavClick(link.href)
                        }}
                        className="group flex items-center text-slate-400 hover:text-primary-455 transition-colors duration-300"
                      >
                        <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">
                          {link.name}
                        </span>
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        className="group flex items-center text-slate-400 hover:text-primary-455 transition-colors duration-300"
                      >
                        <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">
                          {link.name}
                        </span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Support Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Support</h3>
              <ul className="space-y-3 text-sm">
                {footerLinks.support.map((link) => (
                  <li key={link.name}>
                    {link.href.startsWith('/#') ? (
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault()
                          handleNavClick(link.href)
                        }}
                        className="group flex items-center text-slate-400 hover:text-primary-460 transition-colors duration-300"
                      >
                        <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">
                          {link.name}
                        </span>
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        className="group flex items-center text-slate-400 hover:text-primary-460 transition-colors duration-300"
                      >
                        <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">
                          {link.name}
                        </span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* 3. Engineering Capabilities Tech Stack Row */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="border-t border-white/10 pt-8 mt-16"
          >
            <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-[11px] font-bold uppercase tracking-widest text-slate-500">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
                Altium PCB Design
              </span>
              <span className="text-slate-700 hidden sm:inline">•</span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                Ansys HFSS RF Simulation
              </span>
              <span className="text-slate-700 hidden sm:inline">•</span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                STM32 & ESP32 Firmware
              </span>
              <span className="text-slate-700 hidden sm:inline">•</span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
                IoT Systems Architectures
              </span>
              <span className="text-slate-700 hidden sm:inline">•</span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-pulse" />
                React/Next.js Web Platforms
              </span>
            </div>
          </motion.div>

          {/* 4. Bottom Footer Bar (Socials & Copyright) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 pt-6 border-t border-white/5"
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              {/* Animated Social Badges */}
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                    aria-label={social.name}
                    whileHover={{ 
                      scale: 1.1,
                      y: -2,
                      borderColor: 'rgba(255, 255, 255, 0.25)',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.25)'
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
              <div className="text-slate-500 text-xs text-center md:text-right">
                © {currentYear} Eroots Technology. All rights reserved. Designed for smarter engineering.
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </footer>
  )
}

export default Footer
