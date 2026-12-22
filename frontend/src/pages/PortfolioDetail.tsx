import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Project, Service } from '../types'
import { api } from '../utils/api'

export default function PortfolioDetail({ kind }: { kind: 'projects' | 'services' }) {
  const { id } = useParams()
  const [item, setItem] = useState<Project | Service | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setItem(null)
    setError('')
    api.get(`/${kind}/${encodeURIComponent(id || '')}`).then(response => {
      if (active) setItem(response.data.data)
    }).catch(() => {
      if (active) setError('This item could not be loaded.')
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [id, kind])

  const tags = item ? ('technologies' in item ? item.technologies : item.features) : []
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <article className="max-w-3xl mx-auto rounded-xl bg-white p-6 sm:p-10 shadow-lg">
        <Link to={`/${kind}`} className="text-blue-700 hover:underline">Back to {kind}</Link>
        {loading ? <p className="mt-6">Loading...</p> : error || !item ? (
          <p role="alert" className="mt-6">{error || 'Item not found.'}</p>
        ) : (
          <>
            <Helmet><title>{item.title} - Eroots Technology</title></Helmet>
            <h1 className="mt-6 text-3xl font-bold text-gray-900">{item.title}</h1>
            <p className="mt-4 text-gray-700 whitespace-pre-line">{item.description}</p>
            {'status' in item && <p className="mt-4 text-gray-600">Status: {item.status}</p>}
            {!!tags?.length && <ul className="mt-6 flex flex-wrap gap-2">{tags.map((tag, index) => (
              <li key={index} className="rounded-full bg-blue-50 px-3 py-1 text-blue-800">{tag}</li>
            ))}</ul>}
            <Link to="/contact" className="mt-8 inline-block text-blue-700 hover:underline">Contact us</Link>
          </>
        )}
      </article>
    </div>
  )
}
