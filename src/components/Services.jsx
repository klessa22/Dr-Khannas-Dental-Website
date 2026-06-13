import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  { title: 'Smile Designing',      emoji: '✨', desc: 'Digital Smile Design with precision porcelain veneers and composite artistry to craft your perfect smile.' },
  { title: 'Dental Implants',      emoji: '🔩', desc: 'Computer-guided titanium and zirconia implants for a lifetime of natural-looking, stable teeth.' },
  { title: 'Clear Aligners',       emoji: '💎', desc: 'Invisible, custom aligner trays for discreet, comfortable, metal-free teeth straightening.' },
  { title: 'Root Canal Treatment', emoji: '🦷', desc: 'Microscope-assisted, single-visit pain-free root canals to save infected teeth and stop toothache.' },
  { title: 'Cosmetic Dentistry',   emoji: '🌟', desc: 'Composite bonding, contouring, and laminates for a balanced, confident aesthetic smile.' },
  { title: 'Teeth Whitening',      emoji: '◉',  desc: 'Laser in-office whitening — lift years of staining by up to 8 shades in under an hour.' },
  { title: 'Crowns & Bridges',     emoji: '👑', desc: 'Metal-free Zirconia and E-max restorations for strength, beauty, and biocompatibility.' },
  { title: 'Dental Cleaning',      emoji: '🧼', desc: 'Ultrasonic scaling, polishing, and oral hygiene coaching to protect your gum health long-term.' },
]

const serviceColors = [
  'from-blue-50 to-indigo-50',
  'from-slate-50 to-blue-50',
  'from-sky-50 to-cyan-50',
  'from-amber-50 to-yellow-50',
  'from-violet-50 to-purple-50',
  'from-cyan-50 to-sky-50',
  'from-yellow-50 to-amber-50',
  'from-emerald-50 to-teal-50',
]

export default function Services() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.svc-card', { y: 50, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 78%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const selectService = (title) => {
    window.dispatchEvent(new CustomEvent('selectService', { detail: title }))
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" ref={sectionRef} className="relative py-24 bg-white overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,180,216,0.05) 0%, transparent 70%)', transform: 'translate(-30%, -30%)' }} />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(197,163,90,0.06) 0%, transparent 70%)', transform: 'translate(30%, 30%)' }} />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 xl:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-label">Spectrum of Care</span>
          <div className="gold-divider mx-auto" />
          <h2 className="font-display text-4xl md:text-5xl font-light text-primary mb-4">
            Bespoke Treatments &{' '}
            <span className="italic font-medium" style={{ color: '#b8922a' }}>Specialist Services</span>
          </h2>
          <p className="font-body text-sm md:text-base leading-relaxed" style={{ color: '#64748b' }}>
            Complete family dental care, surgical implantology, and premium cosmetic makeovers — all under one roof.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((svc, i) => (
            <div
              key={i}
              className={`svc-card group relative flex flex-col p-7 rounded-2xl bg-gradient-to-br ${serviceColors[i]} border border-slate-100/80 overflow-hidden cursor-default`}
              style={{ transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)' }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-6px)'
                e.currentTarget.style.boxShadow = '0 20px 40px -12px rgba(11,37,69,0.12), 0 0 0 1px rgba(197,163,90,0.15)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Gradient border reveal on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent-cyan via-accent-gold to-accent-gold opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* Icon */}
              <div className="w-11 h-11 rounded-xl bg-white/80 border border-white shadow-sm flex items-center justify-center text-xl mb-5 group-hover:scale-110 transition-transform duration-300">
                {svc.emoji}
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-display text-[1.1rem] font-bold text-primary mb-2 leading-tight group-hover:text-accent-gold-dark transition-colors duration-300">
                  {svc.title}
                </h3>
                <p className="font-body text-sm leading-relaxed mb-5" style={{ color: '#5a7592' }}>
                  {svc.desc}
                </p>
              </div>

              <button
                onClick={() => selectService(svc.title)}
                className="flex items-center gap-1 font-body text-[0.7rem] font-semibold tracking-widest uppercase transition-colors duration-300 cursor-pointer self-start"
                style={{ color: '#a8882e' }}
                onMouseEnter={e => e.currentTarget.style.color = '#0b2545'}
                onMouseLeave={e => e.currentTarget.style.color = '#a8882e'}
              >
                Book This Service
                <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
