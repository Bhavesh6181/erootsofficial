import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Mail, MessageSquare, X as CloseIcon } from 'lucide-react'

interface SocialItem {
  name: string
  icon: React.ReactNode
  href: string
  color: string
  glowColor: string
}

const SocialDock: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  
  // Track position and side for dragging and snapping
  const [position, setPosition] = useState({ x: 24, y: 300 })
  const [side, setSide] = useState<'left' | 'right'>('left')
  const [isDragging, setIsDragging] = useState(false)

  // Initialize position to vertically centered on mount
  useEffect(() => {
    const handleResize = () => {
      const windowHeight = window.innerHeight;
      const initialY = windowHeight / 2 - 28; // Center vertically (56px is orb height)
      setPosition(prev => ({
        x: prev.x,
        y: Math.max(24, Math.min(windowHeight - 80, initialY))
      }));
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Custom SVG Icons for high fidelity brand representation
  const WhatsAppIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
    </svg>
  )

  const InstagramIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )

  const LinkedInIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  )

  const XIcon = () => (
    <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )

  const socialItems: SocialItem[] = [
    {
      name: 'WhatsApp',
      icon: <WhatsAppIcon />,
      href: 'https://wa.me/917350059825',
      color: '#25D366',
      glowColor: 'rgba(37, 211, 102, 0.5)'
    },
    {
      name: 'Instagram',
      icon: <InstagramIcon />,
      href: 'https://www.instagram.com/eroots_technology/',
      color: '#E1306C',
      glowColor: 'rgba(225, 48, 108, 0.5)'
    },
    {
      name: 'LinkedIn',
      icon: <LinkedInIcon />,
      href: 'https://www.linkedin.com/company/eroots-technology/',
      color: '#0A66C2',
      glowColor: 'rgba(10, 102, 194, 0.5)'
    },
    {
      name: '𝕏',
      icon: <XIcon />,
      href: 'https://x.com/ErootsTech',
      color: '#111827',
      glowColor: 'rgba(17, 24, 39, 0.5)'
    },
    {
      name: 'Call',
      icon: <Phone className="w-4.5 h-4.5" />,
      href: 'tel:+917350059825',
      color: '#3b82f6',
      glowColor: 'rgba(59, 130, 246, 0.5)'
    },
    {
      name: 'Email',
      icon: <Mail className="w-4.5 h-4.5" />,
      href: 'mailto:eroots2025@gmail.com',
      color: '#ea4335',
      glowColor: 'rgba(234, 67, 53, 0.5)'
    }
  ]

  // Snapping logic on Drag End
  const handleDragEnd = (event: any, info: any) => {
    setIsDragging(false);
    const pointerX = info.point.x;
    const pointerY = info.point.y;
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    
    // Determine nearest edge (left or right)
    const isLeft = pointerX < windowWidth / 2;
    const snapX = isLeft ? 24 : windowWidth - 56 - 24; // 56 is button width, 24 is margin
    
    // Constrain Y inside viewport limits
    const snapY = Math.max(24, Math.min(windowHeight - 56 - 24, pointerY - 28)); // 28 is half button height
    
    setSide(isLeft ? 'left' : 'right');
    setPosition({ x: snapX, y: snapY });
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <motion.div
        drag
        dragMomentum={false}
        dragElastic={0.1}
        dragConstraints={{
          left: 12,
          right: window.innerWidth - 56 - 12,
          top: 12,
          bottom: window.innerHeight - 56 - 12
        }}
        onDragStart={() => {
          setIsDragging(true);
          setIsOpen(false); // Auto-collapse menu when dragging starts
        }}
        onDragEnd={handleDragEnd}
        animate={{ 
          x: position.x, 
          y: position.y,
          scale: isDragging ? 1.08 : 1
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        className="absolute pointer-events-auto flex items-center select-none"
        style={{
          flexDirection: side === 'left' ? 'row' : 'row-reverse'
        }}
      >
        {/* Main Floating Trigger Button / Orb */}
        <motion.button
          onClick={() => {
            if (!isDragging) setIsOpen(!isOpen);
          }}
          className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl relative border border-white/15 bg-slate-950/85 backdrop-blur-md cursor-grab active:cursor-grabbing z-20"
          style={{
            boxShadow: isOpen 
              ? '0 0 25px rgba(59, 130, 246, 0.45), 0 8px 30px rgba(0,0,0,0.45)' 
              : '0 8px 32px rgba(0,0,0,0.35)'
          }}
          whileHover={{ 
            scale: 1.06,
            boxShadow: '0 0 20px rgba(255,255,255,0.15), 0 8px 32px rgba(0,0,0,0.4)'
          }}
          whileTap={{ scale: 0.94 }}
          animate={{ rotate: isOpen ? 135 : 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          {/* Outer Ring pulse animation when closed */}
          {!isOpen && (
            <span className="absolute inset-0 rounded-full border border-primary-500/20 animate-ping opacity-60 pointer-events-none" />
          )}
          {isOpen ? (
            <CloseIcon className="w-5.5 h-5.5 text-primary-400" />
          ) : (
            <MessageSquare className="w-5.5 h-5.5 text-primary-400" />
          )}
        </motion.button>

        {/* Sliding Social Menu Capsule */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="flex items-center bg-slate-950/75 dark:bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-full py-2 px-3 shadow-[0_8px_32px_rgba(0,0,0,0.3)] gap-2.5 z-10 relative"
              initial={{ 
                opacity: 0, 
                width: 0,
                x: side === 'left' ? -20 : 20,
                scale: 0.8
              }}
              animate={{ 
                opacity: 1, 
                width: 'auto',
                x: side === 'left' ? 12 : -12,
                scale: 1
              }}
              exit={{ 
                opacity: 0, 
                width: 0,
                x: side === 'left' ? -20 : 20,
                scale: 0.8
              }}
              transition={{ type: 'spring', stiffness: 240, damping: 22 }}
              style={{
                flexDirection: side === 'left' ? 'row' : 'row-reverse'
              }}
            >
              {socialItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  className="relative"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    type: 'spring', 
                    stiffness: 300, 
                    damping: 18,
                    delay: index * 0.04 
                  }}
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                >
                  <motion.a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all border border-white/10 bg-slate-900/90 relative z-10"
                    style={{
                      boxShadow: hoveredIndex === index 
                        ? `0 0 15px ${item.glowColor}` 
                        : '0 4px 8px rgba(0, 0, 0, 0.15)',
                      backgroundColor: hoveredIndex === index ? item.color : '#0f172a',
                      borderColor: hoveredIndex === index ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.1)'
                    }}
                    whileHover={{ 
                      scale: 1.15, 
                      y: -2,
                      rotate: [0, -5, 5, 0],
                      transition: { duration: 0.25 }
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {item.icon}
                  </motion.a>

                  {/* Micro Tooltip */}
                  <AnimatePresence>
                    {hoveredIndex === index && (
                      <motion.div
                        className="absolute bottom-13 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-white/10 text-[10px] font-bold text-white whitespace-nowrap shadow-lg pointer-events-none z-30"
                        initial={{ opacity: 0, y: 5, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      >
                        {/* Little Arrow */}
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[3.5px] w-1.5 h-1.5 rotate-45 bg-slate-950 border-r border-b border-white/10" />
                        {item.name}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default SocialDock
