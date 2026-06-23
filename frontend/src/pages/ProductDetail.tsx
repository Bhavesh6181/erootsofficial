import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { api } from '../utils/api'
import { Product } from '../types'
import { canUseDemoFallbacks } from '../utils/runtime'
import { 
  ArrowLeft, Star, ShoppingCart, Truck, Shield, RefreshCw, 
  Minus, Plus, ShieldCheck, Sparkles, AlertCircle, 
  TrendingDown, Check, Cpu, Activity, Zap, Cable, Layers, RotateCw, Info
} from 'lucide-react'
import toast from 'react-hot-toast'

const demoProducts: Product[] = [
  {
    _id: '1',
    name: 'ESP32-S3 Development Board',
    description: 'The ESP32-S3 is a dual-core XTensa 32-bit LX7 microcontroller capable of running at 240 MHz. In addition to its powerful processing cores, it features integrated 2.4 GHz Wi-Fi and Bluetooth 5 (LE) connectivity. This board includes 8MB of flash memory, dual Type-C USB ports, and breakout pins for complete access to the GPIO matrix. Optimized for advanced IoT computing, machine learning, and hardware prototyping.',
    price: 480,
    originalPrice: 550,
    discountPercentage: 13,
    category: 'microcontrollers',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80',
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&q=80'
    ],
    stock: 8,
    featured: true,
    rating: {
      average: 4.8,
      count: 42
    },
    features: [
      'Xtensa® dual-core 32-bit LX7 microprocessor, up to 240 MHz',
      'Wi-Fi 2.4 GHz & Bluetooth 5 (LE) co-existence module',
      '8MB flash memory & 512KB SRAM internal storage',
      'Dual Type-C USB interfaces (OTG/Direct & UART debug bridge)',
      'Rich peripheral interfaces: ADC, DAC, Touch, SPI, I2C, I2S',
      'Compatible with Arduino IDE, ESP-IDF, and MicroPython'
    ],
    specifications: {
      'Microcontroller': 'ESP32-S3-WROOM-1-N8',
      'Core Speed': '240 MHz Dual-Core',
      'SRAM': '512 KB',
      'Flash Memory': '8 MB',
      'Wireless Type': '802.11 b/g/n Wi-Fi & Bluetooth 5.0 LE',
      'Working Voltage': '3.3V (Pins) / 5V (USB-C)',
      'Dimensions': '51.8mm x 28.5mm'
    }
  },
  {
    _id: '2',
    name: 'DHT22 Precision Sensor Module',
    description: 'The DHT22 is a high-performance digital relative temperature and humidity sensor. It utilizes a capacitive humidity sensor and a thermistor to measure the surrounding air, outputting a calibrated digital signal on the data pin. This module comes pre-assembled on a breadboard-friendly breakout board containing a pull-up resistor and decoupling capacitor for noise filtering, requiring zero extra components.',
    price: 240,
    originalPrice: 280,
    discountPercentage: 14,
    category: 'sensors',
    image: 'https://images.unsplash.com/photo-1601132359864-c974e79890ac?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1601132359864-c974e79890ac?w=600&q=80',
      'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=600&q=80'
    ],
    stock: 120,
    featured: true,
    rating: {
      average: 4.6,
      count: 78
    },
    features: [
      'High precision measurements of ambient temperature and relative humidity',
      'Single-wire digital interface (no analog inputs required)',
      'Extremely low power consumption with automatic sleep state',
      'Pre-mounted breakout board with on-board filtering components',
      'Extended transmission distance up to 20 meters without signal loss'
    ],
    specifications: {
      'Power Supply': '3.3V to 5.5V DC',
      'Output Signal': 'Digital signal via single-bus',
      'Sensing Element': 'Polymer capacitor / NTC thermistor',
      'Measuring Range': 'Humidity 0-100% RH; Temperature -40 to 80°C',
      'Accuracy': 'Humidity ±2% RH; Temperature ±0.5°C',
      'Resolution': 'Humidity 0.1% RH; Temperature 0.1°C',
      'Sampling Interval': '2.0 seconds'
    }
  },
  {
    _id: '3',
    name: 'LiPo Battery Charge Controller',
    description: 'A miniature constant-current/constant-voltage (CC/CV) linear charger for single-cell lithium-ion or lithium-polymer batteries. Powered by the TP4056 IC, this module features built-in dual-protection chips to prevent battery over-discharge, over-charge, and reverse current flow. An ideal solution for powering portable DIY microcontrollers, wearable electronics, and IoT nodes.',
    price: 90,
    originalPrice: 120,
    discountPercentage: 25,
    category: 'power',
    image: 'https://images.unsplash.com/photo-1591238372238-cf9c8b446def?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1591238372238-cf9c8b446def?w=600&q=80',
      'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=600&q=80'
    ],
    stock: 45,
    featured: false,
    rating: {
      average: 4.4,
      count: 29
    },
    features: [
      'Constant-current/Constant-voltage (CC/CV) linear charging algorithm',
      'Dual battery protection: over-discharge cutoff & over-current protection',
      'LED status indicators: Red (Charging) and Green/Blue (Fully Charged)',
      'Micro/Type-C USB input interface directly compatible with phone chargers',
      'Adjustable charge rate via single resistor programming'
    ],
    specifications: {
      'Input Voltage': '4.5V to 5.5V DC',
      'Full Charge Voltage': '4.2V ± 1%',
      'Max Charge Current': '1000 mA (1A)',
      'Under-Voltage Cutoff': '2.5V',
      'Over-Current Threshold': '3A',
      'Input Interface': 'USB Type-C',
      'Module Size': '26mm x 17mm'
    }
  },
  {
    _id: '4',
    name: 'Jumper Wire Ribbon Cable (40-pin)',
    description: 'High-quality multi-colored ribbon cable containing 40 individual copper conductor strands. Terminated with robust, molded female-to-female connectors on both ends. This cable is highly flexible and can be easily separated into single or multi-wire headers to fit custom prototyping configurations on standard 2.54mm breadboards and microcontrollers.',
    price: 110,
    originalPrice: 150,
    discountPercentage: 26,
    category: 'connectors',
    image: 'https://images.unsplash.com/photo-1504707748692-419802cf939d?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1504707748692-419802cf939d?w=600&q=80'
    ],
    stock: 0,
    featured: false,
    rating: {
      average: 4.5,
      count: 14
    },
    features: [
      '40-pin multi-color ribbon cable configuration',
      'Secure Female-to-Female molded pin connectors',
      'Standard 2.54mm (0.1") pitch spacing',
      'Flexible, high-quality copper core strands',
      'Colors arranged in sequence for easy visual troubleshooting'
    ],
    specifications: {
      'Pin Count': '40 pins',
      'Connector Type': 'Female to Female',
      'Pitch Size': '2.54 mm (0.1 inch)',
      'Cable Length': '20 cm',
      'Material': 'High-grade PVC & Copper',
      'Conductor Rating': 'Up to 30V / 1A'
    }
  }
]

const getCategoryIcon = (category: string) => {
  switch (String(category || '').toLowerCase()) {
    case 'microcontrollers': return Cpu
    case 'sensors': return Activity
    case 'motors': return RotateCw
    case 'power': return Zap
    case 'connectors': return Cable
    default: return Layers
  }
}

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addToCart, isInCart, getItemQuantity, canAddToCart } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return
      
      try {
        setLoading(true)
        const response = await api.get(`/products/${id}`)
        if (response.data && response.data.success) {
          setProduct(response.data.data)
          setSelectedImage(0)
        } else {
          // If response succeeded but didn't return success status
          throw new Error('API returned unsuccessful response status')
        }
      } catch (error) {
        console.error('Error fetching product:', error)
        
        if (canUseDemoFallbacks) {
          const found = demoProducts.find(p => p._id === id)
          if (found) {
            setProduct(found)
            setSelectedImage(0)
          } else {
            toast.error('Failed to load product details')
            navigate('/store')
          }
        } else {
          toast.error('Failed to load product details')
          navigate('/store')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id, navigate])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price || 0)
  }

  const handleAddToCart = () => {
    if (!product) return
    
    const stockVal = product.stock || 0
    const cartQuantity = getItemQuantity(product._id || '')
    const totalRequest = cartQuantity + quantity

    if (stockVal < totalRequest) {
      toast.error(`Cannot add more items. Max stock is ${stockVal}. (You have ${cartQuantity} in cart)`)
      return
    }

    try {
      addToCart(product, quantity)
      toast.success(`${product.name} added to cart!`)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to add item to cart')
    }
  }

  const handleBuyNow = () => {
    if (!product) return
    
    const stockVal = product.stock || 0
    const cartQuantity = getItemQuantity(product._id || '')
    const totalRequest = cartQuantity + quantity

    if (stockVal < totalRequest) {
      if (cartQuantity > 0) {
        navigate('/cart')
      } else {
        toast.error(`Only ${stockVal} items available.`)
      }
      return
    }

    try {
      addToCart(product, quantity)
      navigate('/cart')
    } catch (error) {
      navigate('/cart')
    }
  }

  const renderStars = (ratingVal: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < ratingVal ? 'text-amber-500 fill-current' : 'text-slate-200'
        }`}
      />
    ))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50/50 flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-sm font-medium text-slate-500 font-mono">Decoding product datasheet...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50/50 flex items-center justify-center pt-16 px-4">
        <div className="text-center bg-white rounded-[2rem] border border-slate-100 p-8 shadow-lg max-w-md w-full">
          <AlertCircle className="w-16 h-16 text-rose-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Component Unresolved</h1>
          <p className="text-sm text-slate-500 mb-6">We could not find the requested component ID. It may have been deprecated or moved.</p>
          <button
            onClick={() => navigate('/store')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 font-bold text-sm transition-all focus-ring touch-target"
            aria-label="Go back to store"
          >
            Return to Component Hub
          </button>
        </div>
      </div>
    )
  }

  // Safe parameters extraction to avoid crashes on undefined schema fields
  const nameVal = product.name || 'Electronic Component'
  const descVal = product.description || 'No description available for this industrial component.'
  const categoryVal = product.category || 'general'
  const priceVal = product.price || 0
  const originalPriceVal = product.originalPrice || 0
  const discountVal = product.discountPercentage || (originalPriceVal > priceVal ? Math.round((1 - priceVal / originalPriceVal) * 100) : 0)
  const hasDiscount = originalPriceVal > priceVal

  const stockVal = product.stock || 0
  const isOutOfStock = stockVal === 0
  const isLowStock = stockVal > 0 && stockVal <= 10
  
  const ratingAverage = product.rating && typeof product.rating.average === 'number' ? product.rating.average : 4.5
  const ratingCount = product.rating && typeof product.rating.count === 'number' ? product.rating.count : 12

  const images = Array.isArray(product.images) && product.images.length > 0 
    ? product.images 
    : [product.image || 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80']

  const hasSpecs = product.specifications && 
    typeof product.specifications === 'object' && 
    !Array.isArray(product.specifications) && 
    Object.keys(product.specifications).length > 0

  const CategoryIcon = getCategoryIcon(categoryVal)

  return (
    <>
      <Helmet>
        <title>{nameVal} - Certified Hardware | Eroots Technology</title>
        <meta name="description" content={descVal} />
      </Helmet>

      <div className="min-h-screen bg-slate-50/50 pb-20 relative overflow-hidden">
        {/* Decorative Grid and mesh overlay */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-3xl" />
          <div className="absolute bottom-1/3 left-0 w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:5rem_5rem] opacity-30" />
        </div>

        <div className="container-custom max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 relative z-10">
          
          {/* Breadcrumb & Navigation */}
          <div className="mb-8 flex items-center justify-between">
            <button
              onClick={() => navigate('/store')}
              className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold text-xs uppercase tracking-wider transition-all focus-ring rounded-full px-4 py-2 bg-white border border-slate-100 shadow-sm"
              aria-label="Go back to store"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Catalog
            </button>
            
            <div className="hidden sm:flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
              <span>Catalog</span>
              <span>/</span>
              <span className="text-blue-600 flex items-center gap-1">
                <CategoryIcon className="w-3 h-3" /> {categoryVal}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Column: Visual Media Gallery */}
            <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-24">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[2rem] border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] p-4 sm:p-6 overflow-hidden relative group"
              >
                {/* Main Media Visualizer */}
                <div className="aspect-video sm:aspect-square md:aspect-[4/3] xl:aspect-square w-full rounded-2xl overflow-hidden bg-slate-50 border border-slate-50 relative">
                  <img
                    src={images[selectedImage]}
                    alt={nameVal}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80'
                    }}
                  />
                  
                  {/* Status Overlay Badges */}
                  <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 pointer-events-none">
                    {product.featured && (
                      <span className="inline-flex items-center gap-1 bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-md shadow-amber-500/10">
                        <Sparkles className="w-3 h-3" /> Featured
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 bg-emerald-500 text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-md shadow-emerald-500/10">
                      <ShieldCheck className="w-3 h-3" /> Industrial Grade
                    </span>
                  </div>

                  {hasDiscount && (
                    <div className="absolute top-4 right-4 z-10 pointer-events-none">
                      <span className="inline-flex items-center gap-0.5 bg-rose-500 text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-md shadow-rose-500/15 animate-pulse">
                        <TrendingDown className="w-3 h-3" /> {discountVal}% OFF
                      </span>
                    </div>
                  )}

                  {/* Stock status overlay */}
                  <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
                    {isOutOfStock ? (
                      <span className="bg-slate-900/90 text-slate-300 border border-slate-700/50 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md">
                        Out of Stock
                      </span>
                    ) : isLowStock ? (
                      <span className="bg-amber-500/90 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md animate-pulse">
                        Only {stockVal} items left
                      </span>
                    ) : (
                      <span className="bg-emerald-500/90 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md">
                        In Stock & Calibrated
                      </span>
                    )}
                  </div>
                </div>

                {/* Micro thumbnail selector strips */}
                {images.length > 1 && (
                  <div className="flex gap-3 mt-4 overflow-x-auto pb-1 scrollbar-thin">
                    {images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 touch-target focus-ring ${
                          selectedImage === index 
                            ? 'border-blue-600 ring-4 ring-blue-500/10' 
                            : 'border-slate-100 hover:border-slate-300'
                        }`}
                        aria-label={`View component perspective ${index + 1}`}
                      >
                        <img
                          src={image}
                          alt={`${nameVal} perspective ${index + 1}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80'
                          }}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>

            {/* Right Column: Spec sheet / Purchase config */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="bg-white rounded-[2rem] border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] p-6 sm:p-8 space-y-6"
              >
                {/* Header context */}
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase font-extrabold tracking-widest text-blue-600 mb-2">
                    <CategoryIcon className="w-3.5 h-3.5" /> {categoryVal}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    {nameVal}
                  </h1>
                </div>

                {/* Rating summary */}
                <div className="flex items-center gap-2 border-b border-slate-50 pb-5">
                  <div className="flex items-center gap-0.5">
                    {renderStars(Math.floor(ratingAverage))}
                  </div>
                  <span className="text-xs font-bold text-slate-800">{ratingAverage}</span>
                  <span className="text-xs text-slate-400">({ratingCount} verified datasheet reviews)</span>
                </div>

                {/* High contrast Price & discount tag */}
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Price Details</span>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                      {formatPrice(priceVal)}
                    </span>
                    {hasDiscount && (
                      <>
                        <span className="text-lg text-slate-400 line-through font-medium">
                          {formatPrice(originalPriceVal)}
                        </span>
                        <span className="bg-rose-50 text-rose-600 text-xs font-bold px-2.5 py-1 rounded-full border border-rose-100">
                          {discountVal}% OFF
                        </span>
                      </>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 block font-mono">Tax and customs inclusive *</span>
                </div>

                {/* Quantity and stock alarm logic */}
                {!isOutOfStock && (
                  <div className="space-y-3 pt-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      Quantity selection
                    </label>
                    <div className="flex items-center gap-4">
                      {/* Interactive pill stepper */}
                      <div className="flex items-center bg-slate-50 border border-slate-100 rounded-2xl p-1 shadow-inner">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-white transition-all disabled:opacity-30 disabled:hover:bg-transparent touch-target focus-ring"
                          disabled={quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-12 text-center text-sm font-bold text-slate-800">{quantity}</span>
                        <button
                          onClick={() => setQuantity(Math.min(stockVal, quantity + 1))}
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-white transition-all disabled:opacity-30 disabled:hover:bg-transparent touch-target focus-ring"
                          disabled={quantity >= stockVal}
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Remaining stock bar indicator */}
                      <div className="flex-1 space-y-1">
                        <div className="flex justify-between text-[10px] font-bold text-slate-500">
                          <span>Stock Capacity</span>
                          <span>{stockVal} Units left</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${isLowStock ? 'bg-amber-500' : 'bg-emerald-500'}`}
                            style={{ width: `${Math.min(100, (stockVal / 150) * 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Primary/Secondary CTA actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    onClick={handleAddToCart}
                    disabled={isOutOfStock}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 disabled:bg-slate-50 disabled:text-slate-300 text-slate-800 rounded-2xl font-bold py-3.5 transition-all flex items-center justify-center gap-2 border border-slate-200/50 focus-ring touch-target"
                    aria-label="Add component to cart"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                  
                  <button
                    onClick={handleBuyNow}
                    disabled={isOutOfStock}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-400 text-white rounded-2xl font-bold py-3.5 shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/15 transition-all flex items-center justify-center gap-2 focus-ring touch-target"
                    aria-label="Buy component now"
                  >
                    Buy Now
                  </button>
                </div>

                {/* Micro guarantees strip */}
                <div className="grid grid-cols-3 gap-2 border-t border-slate-50 pt-5 text-center">
                  <div className="p-3 bg-slate-50/50 rounded-2xl border border-slate-100/50">
                    <Truck className="w-4 h-4 mx-auto text-blue-600 mb-1.5" />
                    <span className="text-[9px] font-bold text-slate-800 uppercase block tracking-wider">Fast Shipping</span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">Free over ₹500</span>
                  </div>
                  <div className="p-3 bg-slate-50/50 rounded-2xl border border-slate-100/50">
                    <Shield className="w-4 h-4 mx-auto text-blue-600 mb-1.5" />
                    <span className="text-[9px] font-bold text-slate-800 uppercase block tracking-wider">QC Certified</span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">1-Year Warranty</span>
                  </div>
                  <div className="p-3 bg-slate-50/50 rounded-2xl border border-slate-100/50">
                    <RefreshCw className="w-4 h-4 mx-auto text-blue-600 mb-1.5" />
                    <span className="text-[9px] font-bold text-slate-800 uppercase block tracking-wider">7-Day Return</span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">Easy swaps</span>
                  </div>
                </div>

              </motion.div>
            </div>

          </div>

          {/* Bento-style specifications and feature breakdown */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Description card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-3">
                  <Info className="w-3.5 h-3.5 text-blue-600" /> Technical Overview
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">Component Description</h2>
                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line font-light">
                  {descVal}
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100/50 mt-6 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-slate-800 block">System Engineering Note:</span>
                  <p className="text-slate-500 leading-normal mt-0.5">
                    For customized OEM modifications, PCB circuit integrations, or volume enterprise orders, please contact the Eroots technical engineering desk directly.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Key Features card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-1 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
            >
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-3">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Features Matrix
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">Core Benefits</h2>
              
              {Array.isArray(product.features) && product.features.length > 0 ? (
                <ul className="space-y-3.5">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-emerald-600" />
                      </div>
                      <span className="text-xs text-slate-600 leading-relaxed font-medium">{String(feature)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="space-y-3.5">
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-emerald-600" />
                    </div>
                    <span className="text-xs text-slate-600 leading-relaxed font-medium">Certified hardware component</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-emerald-600" />
                    </div>
                    <span className="text-xs text-slate-600 leading-relaxed font-medium">Individually QC checked and passed</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-emerald-600" />
                    </div>
                    <span className="text-xs text-slate-600 leading-relaxed font-medium">Standard 2.54mm pinouts where applicable</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-emerald-600" />
                    </div>
                    <span className="text-xs text-slate-600 leading-relaxed font-medium">High noise immunity performance</span>
                  </li>
                </ul>
              )}
            </motion.div>

            {/* Specifications card */}
            {hasSpecs && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="md:col-span-3 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
              >
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-3">
                  <Cpu className="w-3.5 h-3.5 text-blue-600" /> Datasheet specs
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">Specifications Table</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between py-2.5 border-b border-slate-50 text-xs">
                      <span className="font-bold text-slate-500 uppercase tracking-wider">{key}</span>
                      <span className="font-semibold text-slate-800 text-right">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

          </div>

        </div>
      </div>
    </>
  )
}

export default ProductDetail
