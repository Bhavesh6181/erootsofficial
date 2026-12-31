import { Helmet } from 'react-helmet-async'
import AboutSection from '../components/AboutSection'
import WhyErootsSection from '../components/WhyErootsSection'

export default function About() {
  return <div className="home-experience about-page">
    <Helmet><title>About Eroots | Eroots Technology</title><meta name="description" content="Learn how Eroots Technology brings together hardware and software engineering." /></Helmet>
    <AboutSection />
    <WhyErootsSection />
  </div>
}
