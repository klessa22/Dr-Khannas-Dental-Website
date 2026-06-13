import { useState, useRef, useEffect, useCallback } from 'react'
import beforeSmile from '../assets/before_smile.png'
import afterSmile from '../assets/after_smile.png'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function BeforeAfter() {
  const [pos, setPos]           = useState(50)
  const [dragging, setDragging] = useState(false)
  const [hint, setHint]         = useState(true)
  const containerRef = useRef(null)
  const sectionRef   = useRef(null)
  const [containerW, setContainerW] = useState(0)

  // Measure container width reactively
  useEffect(() => {
    if (!containerRef.current) return
    const ro = new ResizeObserver(([e]) => setContainerW(e.contentRect.width))
    ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [])

  // Global mouseup / touchend (run once)
  useEffect(() => {
    const stop = () => setDragging(false)
    window.addEventListener('mouseup', stop)
    window.addEventListener('touchend', stop)
    return () => { window.removeEventListener('mouseup', stop); window.removeEventListener('touchend', stop) }
  }, [])

  const move = useCallback((clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    setPos(x * 100)
    if (hint) setHint(false)
  }, [hint])

  const onMouseMove = useCallback((e) => { if (dragging) move(e.clientX) }, [dragging, move])
  const onTouchMove = useCallback((e) => { if (dragging) { e.preventDefault(); move(e.touches[0].clientX) } }, [dragging, move])

  // Section entrance
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.ba-text-col', { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 78%' } })
      gsap.fromTo('.ba-slider-col', { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 1, delay: 0.15, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 78%' } })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="before-after" ref={sectionRef} className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">

          {/* Text column */}
          <div className="ba-text-col lg:col-span-5 text-left">
            <span className="section-label">Smile Transformations</span>
            <div className="gold-divider" />
            <h2 className="font-display text-4xl md:text-5xl font-light text-primary leading-tight mb-5">
              Precision Cosmetic{' '}
              <span className="italic font-medium" style={{ color: '#b8922a' }}>Makeover Results</span>
            </h2>
            <p className="font-body text-[0.95rem] leading-[1.8] mb-6" style={{ color: '#4a6080' }}>
              Drag the slider to compare a clinical smile transformation. Using custom porcelain laminates and digital smile design, we align, brighten, and refine your tooth geometry to complement your natural facial aesthetics.
            </p>

            <div className="space-y-3 mb-8">
              {[
                ['Bespoke tooth shaping & precision shade matching', '#00b4d8'],
                ['E-max and Zirconia ceramic restorations', '#c5a35a'],
                ['Digitally planned, pain-free execution', '#00b4d8'],
              ].map(([text, dot], i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: dot }} />
                  <span className="font-body text-sm text-primary/80">{text}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => { const el = document.getElementById('contact'); if (el) el.scrollIntoView({ behavior: 'smooth' }) }}
              className="btn-gold"
            >
              Get My Smile Assessment
            </button>
          </div>

          {/* Slider column */}
          <div className="ba-slider-col lg:col-span-7 flex justify-center">
            <div
              ref={containerRef}
              className="relative w-full max-w-[580px] select-none overflow-hidden rounded-[2rem] shadow-2xl border border-slate-100"
              style={{ aspectRatio: '4/3', cursor: 'ew-resize' }}
              onMouseDown={() => setDragging(true)}
              onMouseMove={onMouseMove}
              onTouchStart={() => setDragging(true)}
              onTouchMove={onTouchMove}
            >
              {/* After (background – full width) */}
              <img src={afterSmile} alt="After smile restoration" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />

              {/* Before (foreground – clipped) */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ width: `${pos}%` }}>
                <img
                  src={beforeSmile}
                  alt="Before dental treatment"
                  className="absolute inset-0 object-cover pointer-events-none"
                  style={{ width: containerW > 0 ? `${containerW}px` : '100%', height: '100%' }}
                />
              </div>

              {/* Slider line + knob */}
              <div className="absolute top-0 bottom-0 w-[2px] bg-white shadow-xl pointer-events-none" style={{ left: `${pos}%` }}>
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white shadow-2xl border-2 border-accent-gold flex items-center justify-between px-2.5">
                  <span className="text-accent-gold-dark text-[10px] font-bold">◀</span>
                  <span className="text-accent-gold-dark text-[10px] font-bold">▶</span>
                </div>
              </div>

              {/* Labels – always visible at corners of their respective halves */}
              <div className="absolute top-4 left-4 pointer-events-none z-10">
                <span className="bg-accent-gold/90 backdrop-blur-sm text-white text-[9px] font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full">
                  Before
                </span>
              </div>
              <div className="absolute top-4 right-4 pointer-events-none z-10">
                <span className="bg-primary/80 backdrop-blur-sm text-white text-[9px] font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full">
                  After
                </span>
              </div>

              {/* Drag hint */}
              {hint && (
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full shadow text-[10px] font-semibold text-primary/80 tracking-wide z-10 pointer-events-none">
                  <span>← Drag to Compare →</span>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
