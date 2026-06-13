import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import doctorImg from '../assets/dr_khanna_dentist.png'
import treatmentImg from '../assets/treatment_room.png'

gsap.registerPlugin(ScrollTrigger)

const milestones = [
  { year: '2012', title: 'Clinic Foundation', desc: 'Founded by Dr. Khanna with a mission to provide ethical, advanced dental care to families across Chandigarh.' },
  { year: '2016', title: 'Digital Dentistry Adoption', desc: 'Introduced 3D intraoral scanning and digital panoramic X-ray systems, replacing conventional impressions.' },
  { year: '2021', title: 'Advance Dental Care Expansion', desc: 'Expanded into a multi-operatory luxury center specializing in advanced implantology and complete smile makeovers.' },
  { year: '2024', title: '1,000+ Smiles Transformed', desc: 'Recognized as one of the most trusted cosmetic dental destinations across Punjab and Haryana.' },
]

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-text-reveal',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 78%' } }
      )
      gsap.fromTo('.about-img-left',
        { x: -40, opacity: 0, scale: 1.04 },
        { x: 0, opacity: 1, scale: 1, duration: 1.1, ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 80%' } }
      )
      gsap.fromTo('.about-img-right',
        { x: 40, opacity: 0, scale: 1.04 },
        { x: 0, opacity: 1, scale: 1, duration: 1.1, delay: 0.2, ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 80%' } }
      )
      gsap.fromTo('.timeline-entry',
        { x: -24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.about-timeline', start: 'top 82%' } }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-24 bg-white overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(197,163,90,0.05) 0%, transparent 70%)', transform: 'translate(30%, -20%)' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">

          {/* ── Left: Image composition ── */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[440px]">

              {/* Doctor portrait – main */}
              <div className="about-img-left rounded-3xl overflow-hidden shadow-xl aspect-[3/4] relative">
                <img
                  src={doctorImg}
                  alt="Dr. Khanna – Clinical Director"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  loading="lazy"
                />
                {/* Overlay text */}
                <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-primary-dark/80 via-primary-dark/20 to-transparent">
                  <p className="font-display text-white text-lg font-semibold leading-tight">Dr. Khanna</p>
                  <p className="font-body text-accent-gold-light text-xs tracking-widest uppercase">Clinical Director & Senior Implantologist</p>
                </div>
              </div>

              {/* Treatment room – inset bottom right */}
              <div
                className="about-img-right absolute rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
                style={{ width: '55%', aspectRatio: '1/1', bottom: '-24px', right: '-24px' }}
              >
                <img
                  src={treatmentImg}
                  alt="State-of-the-art treatment room"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>

              {/* Gold corner accent */}
              <div
                className="absolute pointer-events-none"
                style={{ bottom: '-36px', left: '-20px', width: '60px', height: '60px',
                  borderBottom: '2px solid rgba(197,163,90,0.35)', borderLeft: '2px solid rgba(197,163,90,0.35)',
                  borderBottomLeftRadius: '16px' }}
              />
            </div>
          </div>

          {/* ── Right: Narrative + Timeline ── */}
          <div className="lg:col-span-7 flex flex-col items-start pt-4 lg:pt-6">
            <span className="about-text-reveal section-label">Meet Our Clinical Director</span>
            <div className="about-text-reveal gold-divider" />
            <h2 className="about-text-reveal font-display text-4xl md:text-5xl font-light text-primary leading-tight mb-5">
              Empowering Lives Through{' '}
              <span className="italic font-medium" style={{ color: '#b8922a' }}>Exceptional Dentistry</span>
            </h2>

            <p className="about-text-reveal font-body text-[0.95rem] leading-[1.8] mb-4" style={{ color: '#4a6080' }}>
              Under the leadership of <strong className="text-primary font-semibold">Dr. Khanna</strong>, our clinic has spent over a decade building a reputation for precision, warmth, and genuine care. We believe that dentistry should never feel intimidating — it should feel like an investment in yourself.
            </p>
            <p className="about-text-reveal font-body text-[0.95rem] leading-[1.8] mb-10" style={{ color: '#4a6080' }}>
              We practice conservative dentistry — preserving natural tooth structure while delivering world-class aesthetic and restorative outcomes. Our clinic meets international sterilization standards and operates the most advanced digital dental equipment available in Chandigarh.
            </p>

            {/* Timeline */}
            <div className="about-timeline w-full border-l-2 border-slate-100 pl-7 space-y-7">
              {milestones.map((m, i) => (
                <div key={i} className="timeline-entry relative group">
                  {/* Dot */}
                  <div
                    className="absolute -left-[33px] top-1 w-4 h-4 rounded-full border-2 border-white bg-slate-200 group-hover:bg-accent-gold transition-all duration-400 shadow"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                    <span className="font-display text-[1.4rem] font-bold text-accent-gold shrink-0">{m.year}</span>
                    <div>
                      <h4 className="font-body text-sm font-semibold text-primary mb-1 group-hover:text-accent-gold-dark transition-colors">{m.title}</h4>
                      <p className="font-body text-sm leading-relaxed font-light" style={{ color: '#5a7592' }}>{m.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={() => { const el = document.getElementById('contact'); if (el) el.scrollIntoView({ behavior: 'smooth' }) }}
              className="btn-gold mt-10"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
