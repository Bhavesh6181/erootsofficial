import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { ArrowRight, MessageCircle, Star } from 'lucide-react'
import toast from 'react-hot-toast'
import { api } from '../utils/api'

const projectTypes = ['Embedded / PCB', 'IoT & Wireless', 'Automation', 'Mechanical CAD', 'Components', 'Other']
const otherTypePrefix = '[Project type: Other]\n'
const assessmentLabels = ['Engineering Quality', 'Communication', 'Delivery & Timing', 'Technical Support'] as const
type AssessmentLabel = typeof assessmentLabels[number]
interface FeedbackData {
  name: string
  email: string
  content: string
  rating: number
  projectType: string
  assessment: Record<AssessmentLabel, number>
}
const defaults: FeedbackData = {
  name: '', email: '', content: '', rating: 5, projectType: '',
  assessment: { 'Engineering Quality': 5, Communication: 5, 'Delivery & Timing': 5, 'Technical Support': 5 },
}

export default function FeedbackForm() {
  const [submitting, setSubmitting] = useState(false)
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<FeedbackData>({ defaultValues: defaults })
  const rating = watch('rating')
  const projectType = watch('projectType')
  const onSubmit = async (data: FeedbackData) => {
    setSubmitting(true)
    try {
      // The existing API accepts the listed project types and allows an omitted type.
      const payload = data.projectType === 'Other'
        ? { ...data, projectType: undefined, content: otherTypePrefix + data.content }
        : data
      await api.post('/testimonials/submit', payload)
      toast.success('Thank you. Your feedback was submitted for review.')
      reset(defaults)
    } catch {
      toast.error('Could not submit feedback. Please try again.')
    } finally { setSubmitting(false) }
  }
  return <section className="site-section feedback-section" id="feedback">
    <div className="site-container">
      <div className="feedback-heading">
        <span className="feedback-badge"><MessageCircle size={15} /> Client voice</span>
          <h2>Share your feedback.</h2>
        <p>Worked with Eroots? Share your project experience and help us keep engineering to the highest standard.</p>
      </div>
      <form className="feedback-panel" onSubmit={handleSubmit(onSubmit)}>
        <div className="feedback-options">
          <fieldset><legend>1. Your project type</legend>
            <select className="feedback-project-select" aria-label="Your project type" required {...register('projectType', { required: 'Select a project type' })}>
              <option value="">Select a project type</option>
              {projectTypes.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
            {errors.projectType && <small role="alert">{errors.projectType.message}</small>}
          </fieldset>
          <fieldset><legend>2. Rate your experience</legend>
            <div className="feedback-stars">{[1, 2, 3, 4, 5].map(value => <button key={value} type="button" aria-label={`Rate ${value} out of 5`} aria-pressed={rating === value} onClick={() => setValue('rating', value)}><Star size={29} className={value <= rating ? 'selected' : ''} /></button>)}<strong>{rating}/5</strong></div>
            <span className="feedback-rating-label">{['Needs improvement', 'Fair', 'Good', 'Very good', 'Outstanding quality & partnership'][rating - 1]}</span>
          </fieldset>
          <fieldset><legend>3. Quick assessment</legend>
            <div className="feedback-assessments">{assessmentLabels.map(label => <label key={label}>{label}
              <span><input type="range" min="1" max="5" step="1" {...register(`assessment.${label}`, { valueAsNumber: true })} /> <small>{watch(`assessment.${label}`)}/5</small></span>
            </label>)}</div>
          </fieldset>
          <p className="feedback-note">Your insights help shape our engineering workflow.</p>
        </div>
        <div className="feedback-details">
          <fieldset><legend>4. Your details</legend>
            <div className="feedback-fields">
              <label>Your full name *<input placeholder="Your name" autoComplete="name" {...register('name', { required: 'Name is required', maxLength: 100 })} />{errors.name && <small role="alert">{errors.name.message || 'Name is too long'}</small>}</label>
              <label>Email address *<input type="email" placeholder="info@erootstech.com" autoComplete="email" {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })} />{errors.email && <small role="alert">{errors.email.message}</small>}</label>
            </div>
          </fieldset>
          <fieldset><legend>5. Share your experience *</legend>
            <textarea aria-label="Share your experience" placeholder="Tell people what your experience with Eroots was like. How did the scoping, prototyping, or final delivery go?" rows={6} {...register('content', { required: 'Feedback is required', minLength: { value: 20, message: 'Please write at least 20 characters' }, validate: value => value.length <= (projectType === 'Other' ? 500 - otherTypePrefix.length : 500) || 'Feedback is too long' })} />
            {errors.content && <small role="alert">{errors.content.message}</small>}
          </fieldset>
          <button className="feedback-submit" type="submit" disabled={submitting}>{submitting ? 'Submitting…' : 'Send feedback & review'} <ArrowRight size={18} /></button>
        </div>
      </form>
    </div>
  </section>
}
