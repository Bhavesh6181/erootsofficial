import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Project, Service } from '../types'
import { api } from '../utils/api'
import { engineeringServices } from '../data/engineeringServices'
import { serviceCatalog } from '../data/serviceCatalog'
import { divisionServices } from '../data/serviceDivisions'

export default function PortfolioDetail({ kind }: { kind: 'projects' | 'services' }) {
  const { id } = useParams()
  const [item, setItem] = useState<Project | Service | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const localService = kind === 'services' ? divisionServices.find(service => service.slug === id) || engineeringServices.find(service => service.slug === id) || serviceCatalog.find(service => service.slug === id) : undefined

  useEffect(() => {
    if (localService) return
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
  }, [id, kind, localService])

  const displayedItem = localService || item
  const tags = displayedItem ? ('technologies' in displayedItem ? displayedItem.technologies : displayedItem.features) : []
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <article className="max-w-3xl mx-auto rounded-xl bg-white p-6 sm:p-10 shadow-lg">
        <Link to={`/${kind}`} className="text-blue-700 hover:underline">Back to {kind}</Link>
        {!localService && loading ? <p className="mt-6">Loading...</p> : (!localService && error) || !displayedItem ? (
          <p role="alert" className="mt-6">{error || 'Item not found.'}</p>
        ) : (
          <>
            <Helmet><title>{displayedItem.title} - Eroots Technology</title></Helmet>
            <h1 className="mt-6 text-3xl font-bold text-gray-900">{displayedItem.title}</h1>
            {localService && <img className="mt-5 h-56 w-full rounded-lg object-cover" src={localService.image} alt="" />}
            <p className="mt-4 text-gray-700 whitespace-pre-line">{displayedItem.description}</p>
            {localService?.slug === 'vlsi-design' && <p className="mt-2 text-xs text-gray-600">Photo <a className="underline" href="https://commons.wikimedia.org/wiki/File:Silicon_die.jpg">by Le hollandais volant</a> (<a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, cropped).</p>}
            {localService?.slug === 'mechanical-engineering' && <p className="mt-2 text-xs text-gray-600">Photo <a className="underline" href="https://unsplash.com/photos/two-metal-mechanical-parts-on-engineering-blueprints-SRqJ3eli-4I">by EnCata PD / Unsplash</a>.</p>}
            {'status' in displayedItem && <p className="mt-4 text-gray-600">Status: {displayedItem.status}</p>}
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
