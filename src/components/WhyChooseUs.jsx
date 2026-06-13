import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ShieldCheck, Award, Heart, Sparkles, Clock, Zap } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const features = [
  { icon: Award,       color: '#c5a35a', bg: '#fffbf0', title: 'Expert Team',            desc: 'Led by Dr. Khanna, our specialists hold advanced global certifications in implantology and cosmetic dentistry.' },
  { icon: Sparkles,    color: '#00b4d8', bg: '#f0faff', title: 'Advanced Technology',    desc: '3D intraoral scanners, CBCT imaging, CAD/CAM design, and laser dentistry for precision-first treatments.' },
  { icon: Zap,         color: '#c5a35a', bg: '#fffbf0', title: 'Pain-Free Experience',   desc: 'Modern anesthesia, sedation options, and calming workflows ensure every visit is genuinely comfortable.' },
  { icon: Heart,       color: '#e85d6e', bg: '#fff5f5', title: 'Patient-First Care',     desc: 'Fully personalized treatment plans designed around your schedule, concerns, aesthetic goals, and budget.' },
  { icon: ShieldCheck, color: '#00b4d8', bg: '#f0faff', title: 'Class-B Sterilization', desc: 'European-standard autoclaves with pre-vacuum cycles. Every instrument is fully sterilized before each use.' },
  { icon: Clock,       color: '#c5a35a', bg: '#fffbf0', title: 'Emergency Support',      desc: 'Daily priority buffer slots for toothache, fractures, and dental trauma. Call us for same-day urgent care.' },
]

const stats = [
  { id: 'stat-rating',   target: 5.0, dec: 1, label: 'Google Rating',   suffix: '★' },
  { id: 'stat-reviews',  target: 77,  dec: 0, label: 'Patient Reviews', suffix: '+' },
  { id: 'stat-patients', target: 1000,dec: 0, label: 'Happy Patients',  suffix: '+' },
  { id: 'stat-years',    target: 12,  dec: 0, label: 'Years of Trust',  suffix: '+' },
]

export default function WhyChooseUs() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.wcu-card', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 80%' },
      })

      stats.forEach(({ id, target, dec }) => {
        const statEl = document.getElementById(id)
        if (!statEl) return
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target, duration: 2.2, ease: 'power2.out',
          scrollTrigger: { trigger: '.wcu-stats', start: 'top 85%' },
          onUpdate: () => { statEl.textContent = obj.val.toFixed(dec) },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="why-choose-us" ref={sectionRef} className="relative py-24 overflow-hidden" style={{ background: '#f4f7fb' }}>
      {/* Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(197,163,90,0.06) 0%, transparent 70%)', transform: 'translate(20%, -20%)' }} />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 xl:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-label">Clinical Excellence</span>
          <div className="gold-divider mx-auto" />
          <h2 className="font-display text-4xl md:text-5xl font-light text-primary mb-4">
            Why Patients Choose{' '}
            <span className="italic font-medium" style={{ color: '#b8922a' }}>Our Clinic</span>
          </h2>
          <p className="font-body text-sm md:text-base leading-relaxed" style={{ color: '#64748b' }}>
            Medical excellence meets premium hospitality. Every detail is calibrated to make your visit exceptional.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map(({ icon: Icon, color, bg, title, desc }, i) => (
            <div
              key={i}
              className="wcu-card group relative flex flex-col p-7 rounded-2xl border overflow-hidden"
              style={{ background: bg, borderColor: 'rgba(11,37,69,0.06)', transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)' }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-5px)'
                e.currentTarget.style.boxShadow = `0 20px 40px -12px rgba(11,37,69,0.1), 0 0 0 1px ${color}22`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Icon wrapper */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 shadow-sm border"
                style={{ background: 'white', borderColor: `${color}20` }}
              >
                <Icon className="w-5 h-5" style={{ color }} strokeWidth={1.8} />
              </div>

              <h3 className="font-display text-lg font-bold text-primary mb-2 group-hover:text-accent-gold-dark transition-colors duration-300">
                {title}
              </h3>
              <p className="font-body text-sm leading-relaxed" style={{ color: '#5a7592' }}>
                {desc}
              </p>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: `linear-gradient(90deg, ${color}80, ${color})` }}
              />
            </div>
          ))}
        </div>

        {/* Stats banner */}
        <div
          className="wcu-stats grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl shadow-md"
          style={{ background: 'rgba(197,163,90,0.12)' }}
        >
          {stats.map(({ id, label, suffix }, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center py-10 px-6 text-center"
              style={{ background: i % 2 === 0 ? 'white' : '#fefcf5' }}
            >
              <div className="flex items-baseline gap-0.5 mb-1">
                <span id={id} className="font-display text-4xl md:text-5xl font-light text-primary">0</span>
                <span className="font-display text-xl text-accent-gold ml-1">{suffix}</span>
              </div>
              <span className="font-body text-[10px] tracking-[0.22em] uppercase font-semibold" style={{ color: '#7a8fa6' }}>
                {label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
