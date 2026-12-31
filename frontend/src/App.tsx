import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import PageMetadata from './components/PageMetadata'
import Breadcrumb from './components/Breadcrumb'
import Footer from './components/Footer'
import ErootMitra from './components/ErootMitra'
import SocialDock from './components/SocialDock'
import LoadingFallback from './components/LoadingFallback'
import { CartProvider } from './contexts/CartContext'
import { AuthProvider } from './contexts/AuthContext'

// Lazy load all pages for better performance
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Login = lazy(() => import('./pages/Login'))
const Faq = lazy(() => import('./pages/Faq'))
const Services = lazy(() => import('./pages/Services'))
const Projects = lazy(() => import('./pages/Projects'))
const Contact = lazy(() => import('./pages/Contact'))
const Store = lazy(() => import('./pages/Store'))
const PortfolioDetail = lazy(() => import('./pages/PortfolioDetail'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const Cart = lazy(() => import('./pages/Cart'))
const Checkout = lazy(() => import('./pages/Checkout'))
const OrderConfirmation = lazy(() => import('./pages/OrderConfirmation'))
const Admin = lazy(() => import('./pages/Admin'))
const ResetAdminPassword = lazy(() => import('./pages/ResetAdminPassword'))
const AuthCallback = lazy(() => import('./pages/AuthCallback'))
const MyOrders = lazy(() => import('./pages/MyOrders'))

function App() {
  const location = useLocation()
  const isAdminPage = location.pathname === '/admin'
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname, location.hash])

  return (
    <AuthProvider>
      <CartProvider>
        <div className={isAdminPage ? "min-h-screen relative" : "public-site min-h-screen relative"}>
          {!isAdminPage && <PageMetadata />}
          {!isAdminPage && <Navbar />}
          {!isAdminPage && <Breadcrumb />}
          <main
            id="main-content"
            className={isAdminPage ? "focus:outline-none" : "site-main focus:outline-none"}
            tabIndex={-1}
          >
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/login" element={<Login />} />
                <Route path="/faq" element={<Faq />} />
                <Route path="/services" element={<Services />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:id" element={<PortfolioDetail kind="projects" />} />
                <Route path="/services/:id" element={<PortfolioDetail kind="services" />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/store" element={<Store />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-confirmation" element={<OrderConfirmation />} />
                <Route path="/my-orders" element={<MyOrders />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/reset-admin-password" element={<ResetAdminPassword />} />
                <Route path="/auth/callback" element={<AuthCallback />} />
              </Routes>
            </Suspense>
          </main>
          {!isAdminPage && <Footer />}
          {!isAdminPage && <ErootMitra />}
          {!isAdminPage && <SocialDock />}
        </div>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
