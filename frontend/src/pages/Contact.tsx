import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useForm } from 'react-hook-form'
import { ArrowRight, ArrowUpRight, Clock3, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import toast from 'react-hot-toast'
import { api } from '../utils/api'

interface ContactFormData {
  name: string
  email: string
  phone?: string
  serviceType: string
  description: string
}

const serviceTypes = ['Embedded Systems', 'IoT Development', 'PCB Design', 'Antenna Simulation', 'Web/App Development', 'Electronic Components', 'Other']
const wordCount = (value: string) => value.trim() ? value.trim().split(/\s+/).length : 0
const quickServices = [
  { label: 'Embedded Systems', value: 'Embedded Systems', mark: '⚡' },
  { label: 'IoT & Wireless', value: 'IoT Development', mark: '⌁' },
  { label: 'Automation', value: 'Other', mark: '⚙' },
  { label: 'PCB Layout', value: 'PCB Design', mark: '◬' },
  { label: 'Component Sourcing', value: 'Electronic Components', mark: '▰' },
]

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm<ContactFormData>({ defaultValues: { serviceType: '' } })
  const descriptionValue = watch('description') || ''
  const selectedService = watch('serviceType')

  useEffect(() => { window.scrollTo(0, 0) }, [])

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    try {
      const response = await api.post('/requests', data)
      if (response.data.success) {
        toast.success('Request submitted successfully. We’ll be in touch soon.')
        reset({ serviceType: '' })
      }
    } catch (error: any) {
      const errors = error.response?.data?.errors
      if (Array.isArray(errors)) toast.error(errors.map((item: any) => item.msg).join(', '))
      else toast.error(error.response?.data?.message || 'Could not submit your request. Please try again.')
    } finally { setIsSubmitting(false) }
  }

  return <div className="request-page">
    <Helmet>
      <title>Contact Us! - Eroots Technology</title>
      <meta name="description" content="Share your engineering project requirements with Eroots Technology." />
    </Helmet>
    <section className="request-section">
      <div className="request-shell">
        <header className="request-heading">
          <h1>Contact Us!</h1>
          <p>Ready to bring your engineering vision to life? Let’s discuss your project and create something amazing together.</p>
        </header>
        <div className="request-grid">
          <aside className="request-contact-card">
            <div>
              <p className="request-step">01 / Get in touch</p>
              <p className="request-card-intro">We’d love to hear from you. Send us a message and our engineering team will respond as soon as possible.</p>
              <div className="request-contact-list">
                <a href="mailto:eroots2025@gmail.com" className="request-contact-row">
                  <span className="request-contact-icon"><Mail size={19} /></span><span><strong>Email</strong><span>eroots2025@gmail.com</span><small>Direct engineering inbox</small></span>
                </a>
                <a href="tel:+917350059825" className="request-contact-row">
                  <span className="request-contact-icon"><Phone size={19} /></span><span><strong>Phone</strong><span>+91 7350059825</span><small>Mon – Fri, 10:00 AM – 7:00 PM IST</small></span>
                </a>
                <div className="request-contact-row">
                  <span className="request-contact-icon"><MapPin size={19} /></span><span><strong>Locations</strong><span>Pune, Maharashtra, India (Head Office)</span><span>Kolhapur, Maharashtra, India</span><span>Ahilyanagar, Maharashtra, India</span></span>
                </div>
              </div>
            </div>
            <div className="request-social-block">
              <p className="request-step">02 / Connect with us</p>
              <div className="request-social-grid">
                <a className="request-social whatsapp" href="https://wa.me/917350059825" target="_blank" rel="noreferrer"><MessageCircle size={16} /> Chat on WhatsApp <ArrowUpRight size={14} /></a>
                <a className="request-social linkedin" href="https://www.linkedin.com/company/eroots-technology/" target="_blank" rel="noreferrer"><Linkedin size={16} /> Connect on LinkedIn <ArrowUpRight size={14} /></a>
                <a className="request-social arattai" href="https://www.arattai.in/" target="_blank" rel="noreferrer"><MessageCircle size={16} /> Open Arattai <ArrowUpRight size={14} /></a>
                <a className="request-social instagram" href="https://www.instagram.com/eroots_technology/" target="_blank" rel="noreferrer"><Instagram size={16} /> Follow on Instagram <ArrowUpRight size={14} /></a>
                <a className="request-social x-social" href="https://x.com/ErootsTech" target="_blank" rel="noreferrer"><span className="request-x-mark">𝕏</span> Follow on X <ArrowUpRight size={14} /></a>
              </div>
            </div>
          </aside>

          <form className="request-form-card" onSubmit={handleSubmit(onSubmit)}>
            <fieldset>
              <legend className="request-step">03 / Your details</legend>
              <div className="request-fields-grid">
                <label>Full name *<input autoComplete="name" placeholder="Your full name" {...register('name', { required: 'Full name is required', maxLength: { value: 100, message: 'Name must be 100 characters or fewer' } })} />{errors.name && <small role="alert">{errors.name.message}</small>}</label>
                <label>Email address *<input type="email" autoComplete="email" placeholder="info@erootstech.com" {...register('email', { required: 'Email address is required', pattern: { value: /^\S+@\S+$/i, message: 'Enter a valid email address' } })} />{errors.email && <small role="alert">{errors.email.message}</small>}</label>
                <label className="request-phone-field">Phone number<input type="tel" autoComplete="tel" placeholder="+91 7350059825" {...register('phone')} /></label>
              </div>
            </fieldset>
            <fieldset>
              <legend className="request-step">04 / Service type *</legend>
              <div className="request-service-chips">{quickServices.map(service => <button type="button" key={service.label} aria-pressed={selectedService === service.value} onClick={() => setValue('serviceType', service.value, { shouldValidate: true })}><span>{service.mark}</span>{service.label}</button>)}</div>
              <select aria-label="Select project type" {...register('serviceType', { required: 'Please select a service type' })}>
                <option value="">Select project type</option>
                {serviceTypes.map(service => <option key={service} value={service}>{service}</option>)}
              </select>
              {errors.serviceType && <small role="alert">{errors.serviceType.message}</small>}
            </fieldset>
            <fieldset>
              <legend className="request-step">05 / Project description *</legend>
              <textarea rows={5} placeholder="Tell us about your project requirements, timeline, and any specific details… We specialize in schematics, firmware, and prototypes." {...register('description', { required: 'Project description is required', minLength: { value: 20, message: 'Please enter at least 20 characters' }, validate: value => wordCount(value) <= 5000 || 'Description must be 5,000 words or fewer' })} />
              <div className="request-description-meta">{errors.description && <small role="alert">{errors.description.message}</small>}<small>{wordCount(descriptionValue)}/5000 words</small></div>
            </fieldset>
            <button className="request-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Submitting…' : 'Submit request'} <ArrowRight size={18} /></button>
            <p className="request-response-note"><Clock3 size={14} /> We typically respond within 24 hours during working days.</p>
          </form>
        </div>
      </div>
    </section>
  </div>
}
