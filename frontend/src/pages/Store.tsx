import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowUpRight } from 'lucide-react'
import { Product } from '../types'
import { api } from '../utils/api'
import { productImageFallback, productImageUrl } from '../utils/productImage'
import { canUseDemoFallbacks } from '../utils/runtime'

const demoProducts: Product[] = [
  { _id: '1', name: 'ESP32-S3 Development Board', description: 'Dual-core MCU with WiFi, Bluetooth 5 (LE), and 8MB Flash for advanced IoT systems.', price: 480, category: 'microcontrollers', image: '/images/esp8266-nodemcu.jpg', stock: 8, featured: true },
  { _id: '2', name: 'DHT22 Precision Sensor Module', description: 'High-accuracy digital relative temperature and humidity sensor board.', price: 240, category: 'sensors', image: '/images/product-placeholder.svg', stock: 120, featured: true },
]

const categoryLabel = (category: string) => {
  if (category === 'power') return 'Power Modules'
  if (category === 'other') return 'Prototyping'
  return category.replace(/[-_]/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase())
}

export default function Store() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')

  useEffect(() => {
    let active = true
    api.get('/products').then(response => {
      if (active) setProducts(Array.isArray(response.data.data) ? response.data.data : [])
    }).catch(() => {
      if (!active) return
      if (canUseDemoFallbacks) setProducts(demoProducts)
      else setError(true)
    }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const categories = useMemo(() => Array.from(new Set(products.map(product => product.category.toLowerCase()).filter(Boolean))), [products])
  const visible = useMemo(() => products.filter(product =>
    (category === 'all' || product.category.toLowerCase() === category) &&
    `${product.name} ${product.description}`.toLowerCase().includes(search.toLowerCase().trim())
  ).sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price :
    sort === 'name' ? a.name.localeCompare(b.name) : Number(b.featured) - Number(a.featured)), [products, category, search, sort])

  return (
    <section className="store-directory">
      <Helmet><title>Store - Electronic Components | Eroots Technology</title>
        <meta name="description" content="Browse electronic components, development boards, sensors and power modules." /></Helmet>
      <div className="store-directory-inner">
        <header className="store-directory-heading">
          <h1>Electronic components</h1>
          <a className="home-components-browse" href="#component-catalog">Browse store <ArrowUpRight size={17} /></a>
        </header>
        <div id="component-catalog" className="store-directory-filters" aria-label="Filter components">
          {['all', ...categories].map(item => <button type="button" key={item} aria-pressed={category === item}
            onClick={() => setCategory(item)}>{item === 'all' ? 'All Components' : categoryLabel(item)}</button>)}
        </div>
        {loading ? <p role="status">Loading components…</p> : visible.length ? (
          <div className="store-directory-grid">
            {visible.map(product => <article className="store-directory-card" key={product._id || product.name}>
              <div className="home-component-photo-frame">
                <div className="home-component-photo">
                  <img src={product.image ? productImageUrl(product.image) : productImageFallback} alt={product.name} loading="lazy"
                    onError={event => { if (!event.currentTarget.src.endsWith(productImageFallback)) event.currentTarget.src = productImageFallback }} />
                </div>
                <span className="home-component-badge">{categoryLabel(product.category)}</span>
                {product.featured && <span className="home-component-stock">Featured</span>}
              </div>
              <div className="store-directory-info">
                <h2>{product.name}</h2>
                <p>{product.description}</p>
                <div className="store-directory-meta">
                  {product.rating && <span>★ {product.rating.average.toFixed(1)}</span>}
                  <span className={product.stock > 0 ? 'in-stock' : ''}>{product.stock > 0 ? 'In stock' : 'Out of stock'}</span>
                  <strong>From ₹{product.price}</strong>
                </div>
                {product._id && <Link to={`/product/${product._id}`} className="store-directory-link">View product <ArrowUpRight size={16} /></Link>}
              </div>
            </article>)}
          </div>
        ) : <p role="status">{error ? 'Catalog is currently offline. Please contact Eroots directly.' : 'No components found.'}</p>}
        <details className="store-directory-tools">
          <summary>Search and sort catalog</summary>
          <div><input type="search" aria-label="Search components" placeholder="Search components" value={search} onChange={e => setSearch(e.target.value)} />
            <select aria-label="Sort components" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="featured">Featured first</option><option value="name">Alphabetical</option>
              <option value="price-low">Price low to high</option><option value="price-high">Price high to low</option>
            </select></div>
        </details>
      </div>
    </section>
  )
}
