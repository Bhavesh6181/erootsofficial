import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, ChevronRight, Menu, X, UserRound } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { serviceDivisions } from '../data/serviceDivisions'
import './Navbar.css'

const destinations = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Store', to: '/store' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const { pathname, hash } = useLocation()
  const { user } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [expandedDivision, setExpandedDivision] = useState<string | null>('it-services')
  const servicesButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    const query = window.matchMedia('(min-width: 900px)')
    const resize = () => {
      if (query.matches && dialogRef.current?.open) dialogRef.current.close()
    }
    query.addEventListener('change', resize)
    return () => {
      query.removeEventListener('change', resize)
      window.clearTimeout(closeTimer.current)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [menuOpen])

  useEffect(() => {
    if (!servicesOpen) return
    const dismiss = (event: PointerEvent) => {
      if (!(event.target as Element).closest('.er-services-nav')) setServicesOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [servicesOpen])

  const openMenu = () => {
    setClosing(false)
    dialogRef.current?.showModal()
    setMenuOpen(true)
  }

  const closeMenu = () => {
    if (closeTimer.current !== undefined) return
    setClosing(true)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    closeTimer.current = window.setTimeout(() => {
      dialogRef.current?.close()
      closeTimer.current = undefined
    }, reduced ? 0 : 180)
  }

  const onClosed = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = undefined
    setMenuOpen(false)
    setClosing(false)
    setMobileServicesOpen(false)
    setExpandedDivision('it-services')
    toggleRef.current?.focus({ preventScroll: true })
  }

  const renderLinks = (mobile: boolean) => destinations.map(({ label, to }) => {
    const active = to === '/'
      ? pathname === '/' && !hash
      : pathname === to || pathname.startsWith(to + '/')
    if (label === 'Services') return <div key={to} className="er-services-nav"
      onMouseEnter={mobile ? undefined : () => setServicesOpen(true)}
      onMouseLeave={mobile ? undefined : () => { setServicesOpen(false); setExpandedDivision('it-services') }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          if (mobile) setMobileServicesOpen(false)
          else setServicesOpen(false)
        }
      }}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          event.stopPropagation()
          if (mobile) setMobileServicesOpen(false)
          else { setServicesOpen(false); servicesButtonRef.current?.focus() }
        }
      }}>
      <button ref={mobile ? undefined : servicesButtonRef} type="button"
        className={`er-nav-link er-services-trigger${active ? ' er-nav-current' : ''}`}
        aria-expanded={mobile ? mobileServicesOpen : servicesOpen}
        aria-controls={mobile ? 'mobile-services-menu' : 'desktop-services-menu'}
        onClick={() => mobile ? setMobileServicesOpen(value => !value) : setServicesOpen(true)}>
        Services <ChevronDown size={15} aria-hidden="true" />
      </button>
      {(mobile ? mobileServicesOpen : servicesOpen) && <div className={`er-services-menu${expandedDivision ? ' er-services-menu-expanded' : ''}`}
        id={mobile ? 'mobile-services-menu' : 'desktop-services-menu'}
        style={mobile ? undefined : { left: Math.min(-24, window.innerWidth - (servicesButtonRef.current?.getBoundingClientRect().left ?? 0) - (expandedDivision ? 470 : 220) - 12) }}>
        <div className="er-services-menu-heading">Services</div>
        {serviceDivisions.map((division, index) => {
          const expanded = expandedDivision === division.id
          const panelId = `${mobile ? 'mobile' : 'desktop'}-${division.id}-options`
          return <div className="er-services-division" key={division.id} style={{ '--division-row': index + 2 } as CSSProperties}>
            <button type="button" className="er-services-division-toggle" aria-expanded={expanded} aria-controls={panelId}
              onClick={() => setExpandedDivision(division.id)}
              onMouseEnter={mobile ? undefined : () => setExpandedDivision(division.id)}
              onFocus={() => setExpandedDivision(division.id)}>
              <strong>{division.title}</strong><ChevronRight size={16} className="er-services-division-chevron" />
            </button>
            <div className="er-services-options" id={panelId} hidden={!expanded}>
              <p>{division.title}</p>
              {division.services.map(service => <Link key={service.slug} to={'/services/' + service.slug}
                onClick={() => { setServicesOpen(false); setExpandedDivision('it-services'); if (mobile) closeMenu() }}>
                <span>{service.title}</span><ArrowUpRight size={13} aria-hidden="true" />
              </Link>)}
            </div>
          </div>
        })}
      </div>}
    </div>
    return <Link
      key={to}
      to={to}
      className={`er-nav-link${label === 'Contact' ? ' er-nav-contact' : ''}${active ? ' er-nav-current' : ''}`}
      aria-current={active ? 'page' : undefined}
      onClick={mobile ? closeMenu : undefined}
    >
      <span>{label}</span>
      {label === 'Contact' && <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />}
    </Link>
  })

  return <>
    <a className="er-nav-skip" href="#main-content">Skip to main content</a>
    <header className={`er-nav-header${pathname === '/' ? ' er-nav-home' : ''}${scrolled ? ' er-nav-scrolled' : ''}`}>
      <div className="er-nav-inner">
        <Link to="/" className="er-nav-brand" aria-label="Eroots Technology home">
          <img src="/images/eroots-logo.png" alt="" />
          <span className="er-nav-wordmark">
            <strong>Eroots</strong>
            <span>Technology</span>
          </span>
        </Link>
        <nav className="er-nav-desktop" aria-label="Main navigation">{renderLinks(false)}<Link className={`er-nav-link er-nav-account${pathname === '/login' ? ' er-nav-current' : ''}`} to="/login" aria-current={pathname === '/login' ? 'page' : undefined}><UserRound size={16} /> {user ? 'Account' : 'Login'}</Link></nav>
        <button
          ref={toggleRef}
          type="button"
          className="er-nav-toggle"
          aria-label="Open navigation"
          aria-expanded={menuOpen}
          aria-controls="er-nav-dialog"
          onClick={openMenu}
        ><Menu size={23} aria-hidden="true" /></button>
      </div>
      <dialog
        ref={dialogRef}
        id="er-nav-dialog"
        className={`er-nav-dialog${closing ? ' er-nav-closing' : ''}`}
        aria-label="Navigation menu"
        onCancel={event => { event.preventDefault(); closeMenu() }}
        onClose={onClosed}
        onClick={event => { if (event.target === event.currentTarget) closeMenu() }}
      >
        <div className="er-nav-drawer">
          <div className="er-nav-drawer-heading">
            <span>Navigation</span>
            <button type="button" className="er-nav-toggle" aria-label="Close navigation" onClick={closeMenu} autoFocus>
              <X size={23} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile navigation">{renderLinks(true)}<Link className="er-nav-link er-nav-account" to="/login" onClick={closeMenu}><UserRound size={17} /> {user ? 'Account' : 'Login'}</Link></nav>
        </div>
      </dialog>
    </header>
  </>
}
