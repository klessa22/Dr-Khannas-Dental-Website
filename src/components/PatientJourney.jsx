import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CalendarRange, Speech, HeartHandshake, ShieldCheck, Smile, SearchCode } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function PatientJourney() {
  const containerRef = useRef(null)
  const scrollSectionRef = useRef(null)

  useEffect(() => {
    // Only run horizontal pinning animation on desktop screens (width >= 1024px)
    let ctx = gsap.context(() => {
      const scrollSection = scrollSectionRef.current
      if (!scrollSection) return

      const items = scrollSection.querySelectorAll('.journey-step-slide')
      const amountToScroll = scrollSection.offsetWidth - window.innerWidth

      if (window.innerWidth >= 1024 && amountToScroll > 0) {
        gsap.to(scrollSection, {
          x: -amountToScroll - 96, // Add some offset padding
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${scrollSection.offsetWidth}`,
            invalidateOnRefresh: true,
          },
        })

        // Animate progression line in horizontal layout
        gsap.fromTo(
          '.journey-progress-line',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              scrub: 1,
              start: 'top top',
              end: () => `+=${scrollSection.offsetWidth}`,
            },
          }
        )
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const steps = [
    {
      num: '01',
      icon: <CalendarRange className="w-6 h-6 text-accent-gold" />,
      title: 'Request Appointment',
      tagline: 'Book your slot online',
      desc: 'Submit your preferred date and time online. Our front desk reviews and coordinates a prompt booking confirmation.'
    },
    {
      num: '02',
      icon: <Speech className="w-6 h-6 text-accent-cyan" />,
      title: 'Luxury Consultation',
      tagline: 'One-on-one doctor discussion',
      desc: 'Meet Dr. Khanna in a relaxed atmosphere to outline your medical history, visual goals, and personal concerns.'
    },
    {
      num: '03',
      icon: <SearchCode className="w-6 h-6 text-accent-gold" />,
      title: 'Digital Diagnosis',
      tagline: '3D modeling & treatment scan',
      desc: 'Our specialists utilize CBCT 3D X-Rays and intraoral scanners to map out your custom digital dental treatment plan.'
    },
    {
      num: '04',
      icon: <ShieldCheck className="w-6 h-6 text-accent-cyan" />,
      title: 'Precision Treatment',
      tagline: 'Pain-free clinical execution',
      desc: 'Relax in our state-of-the-art treatment suites as our team executes your plan with gentle care and modern technology.'
    },
    {
      num: '05',
      icon: <HeartHandshake className="w-6 h-6 text-accent-gold" />,
      title: 'Wellness Recovery',
      tagline: 'Post-treatment check-in support',
      desc: 'We check in on you. You get a personalized recovery guide, direct dentist contact access, and scheduled follow-ups.'
    },
    {
      num: '06',
      icon: <Smile className="w-6 h-6 text-accent-cyan" />,
      title: 'Radiant Healthy Smile',
      tagline: 'Walk out with confidence',
      desc: 'Join the community of 1000+ happy patients and confidently show off your healthy, sparkling, transformed smile!'
    }
  ]

  return (
    <div 
      ref={containerRef} 
      id="journey" 
      className="relative bg-primary-dark text-white lg:min-h-screen flex flex-col justify-center py-20 lg:py-0 overflow-hidden"
    >
      {/* Background Soft Glows */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent-cyan/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-gold/4 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Title Header (Sticky on desktop, regular on mobile) */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 mb-12 lg:mb-6 text-left relative z-10">
        <span className="font-body text-xs tracking-[0.25em] uppercase text-accent-gold font-semibold mb-3 block">
          PATH TO WELLNESS
        </span>
        <h2 className="font-display text-4xl md:text-5xl font-light leading-tight mb-2">
          Your Premium Patient <span className="italic font-medium text-accent-gold">Journey</span>
        </h2>
        <p className="font-body text-xs md:text-sm text-slate-400 max-w-lg font-light leading-relaxed">
          From the first call to the final smile check, we ensure a seamless, hygienic, and comforting healthcare experience.
        </p>
      </div>

      {/* Horizontal Scroll wrapper for Desktop */}
      <div className="relative w-full flex-1 flex items-center overflow-x-auto lg:overflow-hidden px-6 md:px-12 py-6">
        
        {/* Progress bar in the background (horizontal on desktop) */}
        <div className="hidden lg:block absolute left-12 right-12 h-[1px] bg-slate-800 z-0">
          <div className="journey-progress-line h-full w-full bg-gradient-to-r from-accent-cyan to-accent-gold origin-left transform scale-x-0"></div>
        </div>

        {/* Scroll Container */}
        <div 
          ref={scrollSectionRef} 
          className="flex flex-col lg:flex-row gap-8 lg:gap-16 lg:w-max relative z-10 w-full"
        >
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="journey-step-slide w-full lg:w-[350px] bg-slate-900/60 backdrop-blur-md border border-slate-800/80 p-8 rounded-3xl flex flex-col justify-between aspect-[4/3] lg:aspect-[3/4] relative group hover:border-accent-gold/40 transition-colors duration-500"
            >
              {/* Step number badge */}
              <div className="absolute top-6 right-6 font-display text-5xl font-extralight text-slate-800 group-hover:text-accent-gold/25 transition-colors duration-500">
                {step.num}
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center mb-10 group-hover:bg-accent-gold/10 transition-colors duration-500 border border-slate-800">
                {step.icon}
              </div>

              {/* Text details */}
              <div className="text-left mt-auto">
                <span className="block font-body text-[10px] tracking-widest text-accent-cyan uppercase mb-1 font-semibold">
                  {step.tagline}
                </span>
                <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-accent-gold-light transition-colors duration-500">
                  {step.title}
                </h3>
                <p className="font-body text-xs leading-relaxed font-light" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
