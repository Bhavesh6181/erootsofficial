import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { Testimonial } from '../types'

function ReviewAuthor({ review, featured = false }: { review: Testimonial; featured?: boolean }) {
  const initials = review.name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase()
  return <div className="review-author">
    <div className={'review-avatar' + (featured ? ' review-avatar-featured' : '')} aria-hidden="true">
      {review.avatar ? <img src={review.avatar} alt="" /> : initials}
    </div>
    <div><h3>{review.name}</h3>{review.company && <p>{review.company}</p>}</div>
  </div>
}

function ReviewRating({ rating }: { rating: number }) {
  const value = Math.max(0, Math.min(5, rating || 0))
  return <div className="review-rating" aria-label={`${value} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, index) => <Star key={index} size={17} aria-hidden="true" className={index < value ? 'filled' : ''} />)}
  </div>
}

function ReviewQuote({ content }: { content: string }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = content.length > 260
  return <>
    <blockquote className={isLong && !expanded ? 'review-quote-clamped' : undefined}>“{content}”</blockquote>
    {isLong && <button type="button" className="review-expand" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? 'Show less' : 'Read more'}</button>}
  </>
}

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { amount: 0.1 })
  const count = testimonials.length
  const activeIndex = count ? currentIndex % count : 0
  useEffect(() => {
    if (count < 2 || reduceMotion || !isInView) return
    const timer = window.setTimeout(() => {
      setCurrentIndex(index => (index + 1) % count)
    }, 2000)
    return () => window.clearTimeout(timer)
  }, [activeIndex, count, reduceMotion, isInView])
  if (!count) return null
  const featured = testimonials[activeIndex]
  const supporting = Array.from({ length: Math.min(2, count - 1) }, (_, index) => testimonials[(activeIndex + index + 1) % count])
  const move = (direction: number) => {
    setCurrentIndex(index => (index + direction + count) % count)
  }
  return <section ref={sectionRef} className="site-section home-testimonials" aria-labelledby="testimonials-heading">
    <div className="site-container">
      <div className="review-heading-row">
        <h2 id="testimonials-heading">What our clients say</h2>
        {count > 1 && <div className="review-arrows">
          <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial"><ChevronLeft size={18} /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next testimonial"><ChevronRight size={18} /></button>
        </div>}
      </div>
      <p className="review-intro">Hear from the people who have worked with Eroots Technology.</p>
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: .18, ease: 'easeOut' }}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={activeIndex} className="review-layout review-cards"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: .12, ease: 'easeOut' }}>
          <article className="review-featured">
            <div className="review-quote-mark" aria-hidden="true">“</div>
            <ReviewAuthor review={featured} featured />
            <ReviewRating rating={featured.rating} />
            <ReviewQuote key={featured._id || featured.name} content={featured.content} />
            <Link className="review-case-link" to="/projects">Read case studies <ArrowUpRight size={16} /></Link>
          </article>
          {!!supporting.length && <div className="review-supporting">{supporting.map((review, index) =>
            <article className="review-secondary" key={review._id || index}>
              <div className="review-secondary-top"><ReviewAuthor review={review} /><ReviewRating rating={review.rating} /></div>
              <ReviewQuote key={review._id || review.name} content={review.content} />
            </article>)}</div>}
        </motion.div>
      </AnimatePresence>
      </motion.div>
    </div>
  </section>
}
