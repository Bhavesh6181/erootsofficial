import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'

const pages: Record<string, { title: string; description: string }> = {
  '/': { title: 'Eroots Technology | Engineering ideas into reality', description: 'Explore Eroots hardware, embedded systems, digital engineering and electronic components.' },
  '/about': { title: 'About Eroots | Eroots Technology', description: 'Learn about Eroots hardware and software engineering.' },
  '/faq': { title: 'IT FAQs | Eroots Technology', description: 'Answers to common questions about IT, engineering and planning a project with Eroots.' },
  '/services': { title: 'Engineering Services | Eroots Technology', description: 'Explore engineering services for hardware, embedded systems, connected devices and digital development.' },
  '/projects': { title: 'Engineering Projects | Eroots Technology', description: 'Explore the Eroots engineering project portfolio.' },
  '/store': { title: 'Electronic Components | Eroots Technology', description: 'Browse electronic components, development boards, sensors and power modules.' },
  '/contact': { title: 'Contact | Eroots Technology', description: 'Discuss your engineering requirements with the Eroots team.' },
}

export default function PageMetadata() {
  const { pathname } = useLocation()
  const page = pages[pathname]
  if (!page) return null
  const url = 'https://www.erootstech.com' + pathname
  return <Helmet>
    <link rel="canonical" href={url} />
    <meta name="description" content={page.description} />
    <meta property="og:title" content={page.title} />
    <meta property="og:description" content={page.description} />
    <meta property="og:url" content={url} />
    <meta property="og:type" content="website" />
  </Helmet>
}
