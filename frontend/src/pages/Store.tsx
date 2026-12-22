import { productImageUrl } from '../utils/productImage'
import React, { useEffect, useState, useMemo } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, SlidersHorizontal, ShoppingCart, Eye, 
  Cpu, Activity, Zap, Cable, Layers, Grid, Sparkles,
  ShieldCheck, AlertCircle, TrendingDown, ArrowRight, RotateCw
} from 'lucide-react'
import { useCart } from '../contexts/CartContext'
import { Product } from '../types'
import { api } from '../utils/api'
import toast from 'react-hot-toast'
import { canUseDemoFallbacks } from '../utils/runtime'

const demoProducts: Product[] = [
  {
    _id: '1',
    name: 'ESP32-S3 Development Board',
    description: 'Dual-core MCU with WiFi, Bluetooth 5 (LE), and 8MB Flash for advanced IoT systems.',
    price: 480,
    originalPrice: 550,
    category: 'microcontrollers',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80',
    stock: 8,
    featured: true,
  },
  {
    _id: '2',
    name: 'DHT22 Precision Sensor Module',
    description: 'High-accuracy digital relative temperature and humidity sensor board.',
    price: 240,
    category: 'sensors',
    image: 'https://images.unsplash.com/photo-1601132359864-c974e79890ac?w=600&q=80',
    stock: 120,
    featured: true,
  },
  {
    _id: '3',
    name: 'LiPo Battery Charge Controller',
    description: 'TP4056 1A lithium battery charger board with dual protection ICs.',
    price: 90,
    originalPrice: 120,
    category: 'power',
    image: 'https://images.unsplash.com/photo-1591238372238-cf9c8b446def?w=600&q=80',
    stock: 45,
    featured: false,
  },
  {
    _id: '4',
    name: 'Jumper Wire Ribbon Cable (40-pin)',
    description: 'Female-to-Female multi-color ribbon wire for prototype breadboarding.',
    price: 110,
    category: 'connectors',
    image: 'https://images.unsplash.com/photo-1504707748692-419802cf939d?w=600&q=80',
    stock: 0,
    featured: false,
  }
]

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'microcontrollers': return Cpu
    case 'sensors': return Activity
    case 'motors': return RotateCw
    case 'power': return Zap
    case 'connectors': return Cable
    default: return Layers
  }
}

const Store: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const { addToCart, isInCart, getItemQuantity, canAddToCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products')
        setProducts(response.data.data)
        setFilteredProducts(response.data.data)
        setLoadError(null)
      } catch (error) {
        console.error('Error fetching products:')

        if (canUseDemoFallbacks) {
          setProducts(demoProducts)
          setFilteredProducts(demoProducts)
          setLoadError(null)
        } else {
          setProducts([])
          setFilteredProducts([])
          setLoadError('Catalog is currently offline. Please contact Eroots directly.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // Filter Categories dynamic extraction
  const categoriesList = useMemo(() => {
    const list = new Set<string>()
    products.forEach((p) => {
      if (p.category) list.add(p.category.toLowerCase())
    })
    return ['all', ...Array.from(list)]
  }, [products])

  useEffect(() => {
    let filtered = [...products]

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((product) => product.category.toLowerCase() === selectedCategory)
    }

    if (searchTerm) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'featured':
          return b.featured === a.featured ? 0 : b.featured ? 1 : -1
        case 'name':
        default:
          return a.name.localeCompare(b.name)
      }
    })

    setFilteredProducts(filtered)
  }, [products, searchTerm, selectedCategory, sortBy])

  const handleAddToCart = (product: Product) => {
    try {
      if (product._id && canAddToCart(product._id)) {
        addToCart(product)
        toast.success(`${product.name} added to cart`)
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to add item to cart')
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-sm font-medium text-slate-500">Loading component catalog...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>Store - Electronic Components | Eroots Technology</title>
        <meta
          name="description"
          content="Shop high-grade electronic components, development microcontrollers, sensors, and power modules certified for industrial builds."
        />
      </Helmet>

      <div className="min-h-screen bg-slate-50/50 pb-20">
        
        {/* Dynamic Visual Hero Banner */}
        <div className="relative bg-slate-950 text-white py-16 sm:py-20 overflow-hidden">
          {/* Animated floating decoration elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl animate-float" />
            <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl animate-float" style={{ animationDelay: '2.5s' }} />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25" />
          </div>

          <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blue-400 mb-6 shadow-lg shadow-blue-500/5">
              <Sparkles className="w-3.5 h-3.5" /> Component Hub
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Electronic <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">Components Store</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-400 max-w-2xl mx-auto px-4 font-light">
              Acquire certified, high-performance hardware, PCB modules, sensors, and development microcontrollers customized for rapid innovation.
            </p>
          </div>
        </div>

        {/* Filter, Search & Sorting Panel */}
        <div className="container-custom -translate-y-8 relative z-20 px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] p-4 sm:p-6">
            <div className="flex flex-col gap-6">
              
              {/* Top search & Sort bar */}
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search serials, boards, or parameters..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500/50 text-sm transition-all focus-ring touch-target"
                  />
                </div>

                {/* Sort */}
                <div className="flex items-center gap-3 shrink-0">
                  <SlidersHorizontal className="text-slate-400 w-4 h-4" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-3 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 text-sm bg-white font-medium text-slate-700 cursor-pointer focus-ring touch-target min-w-[180px]"
                  >
                    <option value="name">Sort: Alphabetical</option>
                    <option value="price-low">Sort: Price low to high</option>
                    <option value="price-high">Sort: Price high to low</option>
                    <option value="featured">Sort: Featured first</option>
                  </select>
                </div>
              </div>

              {/* Stepper Navigation Pills for Categories */}
              {categoriesList.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
                  {categoriesList.map((cat) => {
                    const isSelected = selectedCategory === cat
                    const CategoryIcon = cat === 'all' ? Grid : getCategoryIcon(cat)
                    return (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider border whitespace-nowrap shrink-0 transition-all duration-300 focus-ring touch-target ${
                          isSelected
                            ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/10'
                            : 'bg-slate-50/50 border-slate-100 text-slate-500 hover:bg-slate-50 hover:border-slate-200'
                        }`}
                      >
                        <CategoryIcon className="w-3.5 h-3.5" />
                        {cat}
                      </button>
                    )
                  })}
                </div>
              )}

            </div>
          </div>
        </div>

        {/* Catalog Grid View */}
        <div className="container-custom px-4 sm:px-6 lg:px-8 mt-4">
          <AnimatePresence mode="wait">
            {filteredProducts.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm"
              >
                <ShoppingCart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-800 mb-2">
                  {loadError ? 'Catalog Offline' : 'No components found'}
                </h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto">
                  {loadError ? loadError : 'Try adjusting your text search filters or categories to look up other hardware.'}
                </p>
              </motion.div>
            ) : (
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {filteredProducts.map((product) => {
                  const hasDiscount = product.originalPrice && product.originalPrice > product.price
                  const isOutOfStock = product.stock === 0
                  const isLowStock = product.stock > 0 && product.stock <= 10

                  return (
                    <motion.div
                      key={product._id}
                      variants={cardVariants}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-sm hover:shadow-xl hover:border-blue-500/10 transition-all duration-300"
                    >
                      {/* Media image container */}
                      <div className="relative aspect-square overflow-hidden bg-slate-50 border-b border-slate-50">
                        {product.image ? (
                          <img
                            src={productImageUrl(product.image)}
                            alt={product.name}
                            onError={(e) => {
                              if (!e.currentTarget.src.endsWith('/images/product-placeholder.svg')) {
                                e.currentTarget.src = '/images/product-placeholder.svg'
                              }
                            }}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-300">
                            <ShoppingCart className="w-16 h-16 opacity-30" />
                          </div>
                        )}

                        {/* Top overlays */}
                        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                          {product.featured && (
                            <span className="inline-flex items-center gap-1 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                              ★ Featured
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                            <ShieldCheck className="w-3 h-3" /> QC Passed
                          </span>
                        </div>

                        {hasDiscount && (
                          <div className="absolute top-3 right-3 z-10">
                            <span className="inline-flex items-center gap-0.5 bg-rose-500 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm animate-pulse">
                              <TrendingDown className="w-3 h-3" /> SALE
                            </span>
                          </div>
                        )}

                        {/* Stock Overlay Tag */}
                        <div className="absolute bottom-3 left-3 z-10">
                          {isOutOfStock ? (
                            <span className="bg-slate-900/90 text-slate-300 border border-slate-700/50 text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full backdrop-blur-sm">
                              Out of Stock
                            </span>
                          ) : isLowStock ? (
                            <span className="bg-amber-500/90 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full backdrop-blur-sm animate-pulse">
                              Only {product.stock} Left!
                            </span>
                          ) : (
                            <span className="bg-emerald-500/90 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full backdrop-blur-sm">
                              In Stock
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Detail Body */}
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 mb-2 block">
                            {product.category}
                          </span>
                          
                          <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 text-base mb-2 line-clamp-2">
                            {product.name}
                          </h3>
                          
                          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-4">
                            {product.description}
                          </p>
                        </div>

                        {/* Price block */}
                        <div className="border-t border-slate-50 pt-4 mt-auto">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-xl font-extrabold text-slate-900">
                                {formatPrice(product.price)}
                              </span>
                              {hasDiscount && (
                                <span className="text-xs text-gray-400 line-through">
                                  {formatPrice(product.originalPrice || 0)}
                                </span>
                              )}
                            </div>
                            
                            <span className="text-[10px] text-slate-400 font-mono">ID: {product._id}</span>
                          </div>

                          {/* Button actions */}
                          <div className="flex gap-2">
                            <button
                              onClick={() => navigate(`/product/${product._id}`)}
                              className="flex-1 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl font-bold text-xs py-2.5 transition-all flex items-center justify-center gap-1 focus-ring touch-target"
                              aria-label={`View details for ${product.name}`}
                            >
                              <Eye className="w-3.5 h-3.5" />
                              View
                            </button>
                            <button
                              onClick={() => handleAddToCart(product)}
                              disabled={isOutOfStock || !canAddToCart(product._id || '')}
                              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-400 text-white rounded-xl font-bold text-xs py-2.5 transition-all flex items-center justify-center gap-1 focus-ring touch-target"
                              aria-label={`Add ${product.name} to cart`}
                            >
                              <ShoppingCart className="w-3.5 h-3.5" />
                              {isInCart(product._id || '') ? (
                                <span>In Cart ({getItemQuantity(product._id || '')})</span>
                              ) : isOutOfStock ? (
                                <span>Sold Out</span>
                              ) : (
                                <span>Buy</span>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </>
  )
}

export default Store
