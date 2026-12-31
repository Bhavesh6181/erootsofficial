import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function PageHeading({ label, title, description }: {
  label: string; title: string; description: string
}) {
  return <header className="page-heading">
    <div className="site-container">
      <Link className="page-back" to="/"><ArrowLeft size={16} /> Home</Link>
      <p className="site-eyebrow">{label}</p>
      <h1>{title}</h1>
      <p className="page-heading-description">{description}</p>
    </div>
  </header>
}
