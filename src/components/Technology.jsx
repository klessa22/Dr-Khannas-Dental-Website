import { useState, useCallback, useEffect, useRef } from 'react'
import { Cpu, Eye, ShieldAlert, Sparkles, Activity, ChevronRight } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const techList = [
  {
    title: '3D Intraoral Scanning',
    Icon: Cpu,
    tagline: 'No messy paste — direct digital dental impressions.',
    desc: 'Our high-definition intraoral scanners capture thousands of colored 3D photographs per second, constructing a perfect digital replica of your mouth. This replaces gooey traditional impression trays for a quick, precise, and pleasant start to every treatment.',
    metric: '0.05mm',
    metricLabel: 'Impression Accuracy',
    metric2: 'Digital',
    metricLabel2: 'Patient Record',
    accent: '#00b4d8',
    accentBg: 'rgba(0,180,216,0.05)',
  },
  {
    title: 'CBCT 3D Panoramic Imaging',
    Icon: Activity,
    tagline: 'Full 3D jaw & bone structure — zero guesswork.',
    desc: 'Cone Beam CT provides a fully rotatable 3D reconstruction of your teeth, bone thickness, nerve paths, and sinus cavities — critical for planning implant surgeries with absolute precision and minimizing clinical risk.',
    metric: '90%',
    metricLabel: 'Lower Radiation vs CT',
    metric2: '0.03mm',
    metricLabel2: 'Bone Resolution',
    accent: '#c5a35a',
    accentBg: 'rgba(197,163,90,0.05)',
  },
  {
    title: 'Digital Smile Design (DSD)',
    Icon: Sparkles,
    tagline: 'See and test-drive your new smile before we begin.',
    desc: 'Advanced facial analysis software calibrates your facial geometry with tooth sizes, lip lines, and skin tone. We build a digital blueprint and a physical wearable mock-up so you can literally preview your results before any treatment starts.',
    metric: '100%',
    metricLabel: 'Pre-Planned Smile',
    metric2: 'Approved',
    metricLabel2: 'Before Any Work',
    accent: '#00b4d8',
    accentBg: 'rgba(0,180,216,0.05)',
  },
  {
    title: 'Class-B Steam Sterilization',
    Icon: ShieldAlert,
    tagline: 'Hospital-grade double-vacuum sterilization protocols.',
    desc: 'Patient safety is non-negotiable. European Class-B autoclaves run fractional pre-vacuum steam cycles, extracting air from porous instruments before pressure-saturated steam eliminates 100% of bacteria, viruses, and spores.',
    metric: '0.0%',
    metricLabel: 'Contamination Rate',
    metric2: 'ISO',
    metricLabel2: '13485 Certified',
    accent: '#c5a35a',
    accentBg: 'rgba(197,163,90,0.05)',
  },
]

export default function Technology() {
  const [activeTab, setActiveTab] = useState(0)
  const [fading, setFading] = useState(false)
  const sectionRef = useRef(null)

  const changeTab = useCallback((i) => {
    if (i === activeTab) return
    setFading(true)
    setTimeout(() => { setActiveTab(i); setFading(false) }, 220)
  }, [activeTab])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.tech-left', 
        { x: -30, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 78%' } }
      )
      gsap.fromTo('.tech-right', 
        { x: 30, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 1, delay: 0.15, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 78%' } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const active = techList[activeTab]

  return (
    <section id="technology" ref={sectionRef} className="py-24 overflow-hidden" style={{ background: '#f4f7fb' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">

          {/* Left: Intro + tabs */}
          <div className="tech-left lg:col-span-5">
            <span className="section-label">State-of-the-Art Equipment</span>
            <div className="gold-divider" />
            <h2 className="font-display text-4xl md:text-5xl font-light text-primary leading-tight mb-5">
              Precision Driven by{' '}
              <span className="italic font-medium" style={{ color: '#b8922a' }}>Digital Dentistry</span>
            </h2>
            <p className="font-body text-[0.95rem] leading-relaxed mb-8" style={{ color: '#4a6080' }}>
              We invest in the latest clinical technology to make treatments faster, safer, more accurate, and genuinely pain-free.
            </p>

            {/* Tech tabs */}
            <div className="space-y-2.5">
              {techList.map((tech, i) => {
                const isActive = i === activeTab
                return (
                  <button
                    key={i}
                    onClick={() => changeTab(i)}
                    className="w-full text-left flex items-center gap-4 p-4 rounded-xl border cursor-pointer"
                    style={{
                      background: isActive ? 'white' : 'rgba(255,255,255,0.5)',
                      borderColor: isActive ? tech.accent + '55' : 'rgba(11,37,69,0.07)',
                      boxShadow: isActive ? '0 4px 16px rgba(11,37,69,0.07)' : 'none',
                      transform: isActive ? 'translateX(6px)' : 'translateX(0)',
                      transition: 'all 0.35s cubic-bezier(0.16,1,0.3,1)',
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300"
                      style={{ background: isActive ? tech.accent : '#f1f5f9', color: isActive ? 'white' : '#5a7592' }}
                    >
                      <tech.Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block font-body text-sm font-semibold text-primary leading-tight">{tech.title}</span>
                      <span className="block font-body text-[11px] text-slate-500 mt-0.5 truncate">{tech.tagline}</span>
                    </div>
                    <ChevronRight
                      className="w-4 h-4 shrink-0 transition-all duration-300"
                      style={{ color: isActive ? tech.accent : 'rgba(11,37,69,0.2)', transform: isActive ? 'rotate(90deg)' : '' }}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right: Detail panel */}
          <div className="tech-right lg:col-span-7">
            <div
              className="rounded-[2rem] border overflow-hidden shadow-sm"
              style={{ borderColor: 'rgba(11,37,69,0.08)', minHeight: '420px', background: 'white' }}
            >
              {/* Accent top border */}
              <div className="h-[3px] w-full" style={{ background: `linear-gradient(90deg, ${active.accent}, ${active.accent}44)` }} />

              <div
                className="p-8 md:p-10 flex flex-col h-full"
                style={{ opacity: fading ? 0 : 1, transition: 'opacity 0.22s ease', minHeight: '416px' }}
              >
                {/* Status row */}
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full" style={{ background: active.accent, boxShadow: `0 0 0 4px ${active.accent}22` }} />
                  <span className="font-body text-[9px] tracking-[0.25em] uppercase font-semibold" style={{ color: active.accent }}>
                    Active Technology Profile
                  </span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-light text-primary mb-2">{active.title}</h3>
                <p className="font-body text-xs tracking-wider font-semibold uppercase mb-5" style={{ color: active.accent }}>
                  {active.tagline}
                </p>

                <p className="font-body text-sm leading-relaxed flex-1 mb-8" style={{ color: '#4a6080' }}>
                  {active.desc}
                </p>

                {/* Metrics */}
                <div
                  className="grid grid-cols-2 gap-6 border-t pt-7"
                  style={{ borderColor: 'rgba(11,37,69,0.07)' }}
                >
                  <div>
                    <span className="block font-display text-3xl font-light text-primary mb-1">{active.metric}</span>
                    <span className="font-body text-[9px] tracking-[0.2em] uppercase" style={{ color: '#7a8fa6' }}>{active.metricLabel}</span>
                  </div>
                  <div>
                    <span className="block font-display text-3xl font-light text-primary mb-1">{active.metric2}</span>
                    <span className="font-body text-[9px] tracking-[0.2em] uppercase" style={{ color: '#7a8fa6' }}>{active.metricLabel2}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
