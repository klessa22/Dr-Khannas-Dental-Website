import { useState } from 'react'
import { Eye, X } from 'lucide-react'
import lobbyImg     from '../assets/clinic_lobby.png'
import treatmentImg from '../assets/treatment_room.png'
import doctorImg    from '../assets/dr_khanna_dentist.png'
import afterSmile   from '../assets/after_smile.png'
import beforeSmile  from '../assets/before_smile.png'
import { useEffect } from 'react'

const items = [
  { src: lobbyImg,     cat: 'clinic',    title: 'Luxury Reception',      desc: 'Elegant waiting area with marble styling and premium seating.' },
  { src: treatmentImg, cat: 'treatment', title: 'Operatory Suite',        desc: 'State-of-the-art dental chair with CBCT imaging integration.' },
  { src: doctorImg,    cat: 'clinic',    title: 'Doctor Consultation',    desc: 'Personalized care plans crafted in a relaxed clinical setting.' },
  { src: afterSmile,   cat: 'results',   title: 'Veneer Restoration',     desc: 'Precision porcelain veneers — natural shade and alignment.' },
  { src: beforeSmile,  cat: 'results',   title: 'Treatment Assessment',   desc: 'Clinical alignment and shade mapping before restoration.' },
]

const FILTERS = ['All', 'Clinic', 'Treatment', 'Results']

export default function Gallery() {
  const [filter,   setFilter]   = useState('All')
  const [lightbox, setLightbox] = useState(null) // { src, title }

  // Keyboard: close lightbox on Escape
  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => { if (e.key === 'Escape') setLightbox(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  // Body scroll lock while lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightbox ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox])

  const filtered = filter === 'All'
    ? items
    : items.filter(i => i.cat === filter.toLowerCase())

  return (
    <section id="gallery" className="py-24 overflow-hidden" style={{ background: '#f4f7fb' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label">Visual Walkthrough</span>
          <div className="gold-divider mx-auto" />
          <h2 className="font-display text-4xl md:text-5xl font-light text-primary mb-4">
            Our Clinic{' '}
            <span className="italic font-medium" style={{ color: '#b8922a' }}>Gallery</span>
          </h2>
          <p className="font-body text-sm md:text-base leading-relaxed" style={{ color: '#64748b' }}>
            A virtual tour of our premium infrastructure, advanced clinical equipment, and transformation results.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-5 py-2 rounded-full font-body text-[0.7rem] tracking-[0.14em] uppercase font-semibold transition-all duration-300 border cursor-pointer"
              style={filter === f
                ? { background: '#0b2545', color: 'white', borderColor: '#0b2545', boxShadow: '0 4px 12px rgba(11,37,69,0.15)' }
                : { background: 'white', color: '#5a7592', borderColor: 'rgba(11,37,69,0.1)' }
              }
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <div
              key={i}
              onClick={() => setLightbox(item)}
              className="group cursor-pointer rounded-2xl overflow-hidden relative bg-white shadow-sm border border-slate-100 aspect-[4/3]"
              style={{ transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px -8px rgba(11,37,69,0.12)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-[1.06]"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 flex flex-col justify-between p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(to top, rgba(11,37,69,0.75) 0%, rgba(11,37,69,0.3) 50%, rgba(11,37,69,0.05) 100%)' }}>
                <div className="flex justify-end">
                  <div className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-left">
                  <p className="font-body text-[9px] tracking-widest uppercase text-accent-gold font-semibold mb-1">{item.cat}</p>
                  <h4 className="font-display text-lg text-white font-semibold leading-tight mb-1">{item.title}</h4>
                  <p className="font-body text-xs text-white/70 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center p-4 md:p-8"
          style={{ background: 'rgba(6,21,41,0.97)', backdropFilter: 'blur(8px)' }}
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <img
            src={lightbox.src}
            alt={lightbox.title}
            className="max-w-full max-h-[78vh] rounded-2xl shadow-2xl object-contain border border-white/5"
            onClick={e => e.stopPropagation()}
          />

          {lightbox.title && (
            <div className="mt-4 text-center" onClick={e => e.stopPropagation()}>
              <p className="font-display text-white text-lg">{lightbox.title}</p>
              <p className="font-body text-white/55 text-xs mt-1">{lightbox.desc}</p>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
