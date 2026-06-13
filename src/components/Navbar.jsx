import { useState, useEffect, useRef } from 'react'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { name: 'Home',     id: 'home' },
  { name: 'About',    id: 'about' },
  { name: 'Services', id: 'services' },
  { name: 'Technology', id: 'technology' },
  { name: 'Gallery',  id: 'gallery' },
  { name: 'Reviews',  id: 'testimonials' },
  { name: 'FAQs',     id: 'faq' },
  { name: 'Contact',  id: 'contact' },
]

export default function Navbar() {
  const [scrolled,        setScrolled]        = useState(false)
  const [mobileOpen,      setMobileOpen]      = useState(false)
  const [activeSection,   setActiveSection]   = useState('home')
  const ticking = useRef(false)

  useEffect(() => {
    const onScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 40)

          // Active section detection
          const y = window.scrollY + 120
          for (const link of [...navLinks].reverse()) {
            const el = document.getElementById(link.id)
            if (el && el.offsetTop <= y) {
              setActiveSection(link.id)
              break
            }
          }
          ticking.current = false
        })
        ticking.current = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const goto = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-header py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 xl:px-8 flex items-center justify-between gap-6">

          {/* ── Brand ── */}
          <button
            onClick={() => goto('home')}
            className="flex flex-col items-start shrink-0 group"
            aria-label="Go to top"
          >
            <div className="flex items-center gap-2.5">
              {/* Tooth icon */}
              <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none">
                <path
                  d="M14 2C10 2 8 5 8 8c0 5 3 7 3 11 0 3-1.5 5-1.5 5S11 26 14 26s2.5-2 2.5-2-1.5-2-1.5-5c0-4 3-6 3-11 0-3-2-6-4-6z"
                  stroke="#c5a35a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                />
              </svg>
              <span className="font-display text-[1.3rem] font-semibold tracking-[0.08em] text-primary leading-none">
                DR. KHANNA<span className="text-accent-gold">'</span>S
              </span>
            </div>
            <span className="text-[8px] font-body font-medium tracking-[0.3em] uppercase text-accent-gold ml-9 mt-0.5 leading-none">
              Advance Dental Care
            </span>
          </button>

          {/* ── Desktop Links ── */}
          <ul className="hidden xl:flex items-center gap-7">
            {navLinks.map(({ name, id }) => (
              <li key={id}>
                <button
                  onClick={() => goto(id)}
                  className="relative font-body text-[0.72rem] font-medium tracking-[0.12em] uppercase transition-colors duration-250 cursor-pointer pb-0.5"
                  style={{ color: activeSection === id ? '#0b2545' : '#64748b' }}
                >
                  {name}
                  <span
                    className="absolute bottom-0 left-0 h-[1.5px] bg-accent-gold transition-all duration-300"
                    style={{ width: activeSection === id ? '100%' : '0%' }}
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* ── Desktop CTAs ── */}
          <div className="hidden xl:flex items-center gap-4 shrink-0">
            <a
              href="tel:+919872402104"
              className="flex items-center gap-2 font-body text-xs font-semibold text-primary/80 hover:text-primary transition-colors tracking-wide"
            >
              <span className="w-7 h-7 rounded-full bg-accent-gold/10 flex items-center justify-center">
                <Phone className="w-3.5 h-3.5 text-accent-gold" />
              </span>
              +91 98724 02104
            </a>
            <button onClick={() => goto('contact')} className="btn-gold text-[0.7rem]">
              Book Appointment
            </button>
          </div>

          {/* ── Mobile Actions ── */}
          <div className="xl:hidden flex items-center gap-2.5">
            <a
              href="tel:+919872402104"
              className="w-9 h-9 rounded-full border border-accent-gold/25 bg-white/60 backdrop-blur-sm flex items-center justify-center"
            >
              <Phone className="w-3.5 h-3.5 text-accent-gold" />
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-9 h-9 rounded-full border border-slate-200 bg-white/60 backdrop-blur-sm flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-4 h-4 text-primary" /> : <Menu className="w-4 h-4 text-primary" />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Full-Screen Overlay ── */}
      <div
        className={`xl:hidden fixed inset-0 z-40 transition-all duration-500 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ background: 'rgba(6,21,41,0.97)', backdropFilter: 'blur(12px)' }}
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-[0.04] border border-accent-gold" style={{ transform: 'translate(30%, -30%)' }} />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-[0.03] border border-accent-gold" style={{ transform: 'translate(-30%, 30%)' }} />

        <div className="flex flex-col items-center justify-center h-full gap-8 px-8">
          {/* Close */}
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Logo in drawer */}
          <div className="flex flex-col items-center mb-4">
            <span className="font-display text-2xl text-white tracking-widest">DR. KHANNA'S</span>
            <span className="text-[9px] tracking-[0.3em] uppercase text-accent-gold mt-1">Advance Dental Care</span>
          </div>

          {/* Links */}
          <ul className="flex flex-col gap-5 text-center">
            {navLinks.map(({ name, id }, i) => (
              <li
                key={id}
                style={{ animation: mobileOpen ? `fadeSlideUp 0.4s ease forwards ${i * 0.05 + 0.1}s` : 'none', opacity: 0 }}
              >
                <button
                  onClick={() => goto(id)}
                  className="font-display text-2xl tracking-widest transition-colors duration-200 cursor-pointer"
                  style={{ color: activeSection === id ? '#c5a35a' : 'rgba(255,255,255,0.75)' }}
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="flex flex-col w-full max-w-xs gap-3 mt-4">
            <button onClick={() => goto('contact')} className="btn-gold w-full justify-center py-3.5">
              Book Appointment
            </button>
            <a
              href="https://wa.me/919872402104"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full justify-center py-3.5 border-white/20 text-white hover:border-accent-gold hover:text-accent-gold"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
