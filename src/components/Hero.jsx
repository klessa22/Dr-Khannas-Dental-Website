import { useEffect } from 'react'
import { gsap } from 'gsap'
import { Phone, Calendar, ArrowRight, Star, MessageCircle } from 'lucide-react'
import lobbyImg from '../assets/clinic_lobby.png'
import doctorImg from '../assets/dr_khanna_dentist.png'

export default function Hero() {
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })

    tl.fromTo('.h-badge', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' })
      .fromTo('.h-title', { y: 48, opacity: 0, filter: 'blur(8px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1, ease: 'power4.out', stagger: 0.18 }, '-=0.3')
      .fromTo('.h-sub',   { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .fromTo('.h-cta',   { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.08 }, '-=0.4')
      .fromTo('.h-stats', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.3')

    gsap.fromTo('.h-img-frame',
      { scale: 1.06, opacity: 0, clipPath: 'inset(8% 8% 8% 8% round 32px)' },
      { scale: 1,    opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.6, delay: 0.2, ease: 'power4.inOut' }
    )

    // Floating dental icons
    gsap.to('.float-1', { y: -16, rotate: 3,  duration: 6, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    gsap.to('.float-2', { y: 12,  rotate: -2, duration: 7, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.5 })
    gsap.to('.float-3', { y: -10, rotate: 4,  duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.8 })
    gsap.to('.float-4', { y: 14,  rotate: -3, duration: 8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2 })
  }, [])

  const goto = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(145deg, #f4f7fb 0%, #eef3f9 40%, #f8f5ef 100%)' }}
    >
      {/* ── Ambient background glows ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,180,216,0.06) 0%, transparent 70%)' }} />
        <div className="absolute bottom-[-5%] right-[-5%] w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(197,163,90,0.08) 0%, transparent 70%)' }} />
        <div className="absolute top-[40%] right-[30%] w-[300px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(11,37,69,0.04) 0%, transparent 70%)' }} />
      </div>

      {/* ── Floating dental icons ── */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {/* Tooth */}
        <div className="float-1 absolute top-[18%] left-[6%] opacity-[0.12]">
          <svg viewBox="0 0 48 48" className="w-14 h-14 text-primary" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M24 4C16 4 13 9 13 14c0 9 5 12 5 19 0 5-3 7-3 9s2 2 5 2c4 0 3-4 3-6s-1-6 1-6 1 4 1 6-1 6 3 6c3 0 5 0 5-2s-3-4-3-9c0-7 5-10 5-19 0-5-3-10-11-10z"/>
          </svg>
        </div>
        {/* Crown */}
        <div className="float-2 absolute bottom-[22%] left-[4%] opacity-[0.10]">
          <svg viewBox="0 0 48 48" className="w-11 h-11 text-accent-gold" fill="currentColor">
            <path d="M6 20l6 20h24l6-20-10 8-8-13-8 13z" opacity="0.7"/>
          </svg>
        </div>
        {/* Plus/Implant */}
        <div className="float-3 absolute top-[12%] right-[42%] opacity-[0.08]">
          <svg viewBox="0 0 48 48" className="w-10 h-10 text-accent-cyan" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="24" y1="6" x2="24" y2="42"/>
            <line x1="6" y1="24" x2="42" y2="24"/>
          </svg>
        </div>
        {/* Smile arc */}
        <div className="float-4 absolute bottom-[12%] right-[38%] opacity-[0.09]">
          <svg viewBox="0 0 80 40" className="w-20 h-10 text-primary" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 10 Q40 38 75 10" strokeLinecap="round"/>
          </svg>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 xl:px-8 pt-28 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-6 items-center">

        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start">

          {/* Badge */}
          <div className="h-badge flex items-center gap-2.5 px-4 py-1.5 rounded-full mb-7 border"
            style={{ background: 'rgba(197,163,90,0.07)', borderColor: 'rgba(197,163,90,0.25)' }}>
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-accent-gold animate-[ping_1.8s_ease_infinite]" style={{ opacity: 0.5 }} />
              <span className="relative w-2 h-2 rounded-full bg-accent-gold" />
            </span>
            <span className="font-body text-[10px] md:text-[11px] tracking-[0.22em] uppercase font-semibold text-accent-gold-dark">
              Chandigarh's Premier Dental Clinic
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-light text-primary mb-5 leading-[1.05]"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)' }}>
            <span className="h-title block">Creating Healthy &</span>
            <span className="h-title block italic font-medium" style={{ color: '#b8922a' }}>
              Beautiful Smiles
            </span>
          </h1>

          {/* Sub */}
          <p className="h-sub font-body text-base md:text-[1.05rem] leading-[1.75] max-w-[520px] mb-9"
            style={{ color: '#4a6080' }}>
            Advanced dental care delivered with precision, cutting-edge technology, and unparalleled compassion — by Chandigarh's most trusted team.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mb-10">
            <button onClick={() => goto('contact')} className="h-cta btn-gold">
              <Calendar className="w-4 h-4" />
              Book Appointment
            </button>
            <a href="tel:+919872402104" className="h-cta btn-navy">
              <Phone className="w-4 h-4" />
              Call Now
            </a>
            <a
              href="https://wa.me/919872402104?text=Hello%20Dr.%20Khanna%2C%20I%20would%20like%20to%20inquire%20about%20an%20appointment."
              target="_blank" rel="noopener noreferrer"
              className="h-cta btn-outline"
            >
              <MessageCircle className="w-4 h-4 text-accent-gold" />
              WhatsApp
            </a>
          </div>

          {/* Trust stats */}
          <div className="h-stats flex flex-wrap items-center gap-6 pt-6 border-t border-slate-200/70 w-full max-w-md">
            <div className="flex flex-col gap-1">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-body text-xs text-slate-500 leading-none">
                <strong className="text-primary font-semibold">5.0</strong> · 77 Google Reviews
              </span>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div>
              <span className="font-display text-2xl font-light text-primary">1000+</span>
              <span className="block font-body text-[10px] tracking-[0.18em] uppercase text-slate-500 mt-0.5">Happy Patients</span>
            </div>
            <div>
              <span className="font-display text-2xl font-light text-primary">10+</span>
              <span className="block font-body text-[10px] tracking-[0.18em] uppercase text-slate-500 mt-0.5">Years of Trust</span>
            </div>
          </div>
        </div>

        {/* Right Column – Image Composition */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end items-center">
          <div className="relative w-full max-w-[440px]">

            {/* Gold border offset frame */}
            <div
              className="absolute inset-0 rounded-[2.5rem] border border-accent-gold/25"
              style={{ transform: 'translate(12px, 12px)' }}
            />

            {/* Main image card */}
            <div className="h-img-frame relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5]">
              <img
                src={lobbyImg}
                alt="Dr. Khanna's luxury dental clinic reception"
                className="absolute inset-0 w-full h-full object-cover scale-[1.04]"
                style={{ filter: 'brightness(0.78) saturate(0.9)' }}
              />
              {/* Dark vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/50 via-primary-dark/5 to-transparent" />

              {/* Doctor portrait card (floating inset) */}
              <div className="absolute bottom-5 right-5 w-[45%] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl"
                style={{ border: '3px solid white' }}>
                <img
                  src={doctorImg}
                  alt="Dr. Khanna – Senior Implantologist"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Trust badge – top left */}
              <div className="absolute top-5 left-5 flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/90 backdrop-blur-md shadow-lg border border-white/50">
                <div className="w-7 h-7 rounded-full bg-accent-gold/15 flex items-center justify-center">
                  <svg viewBox="0 0 20 20" className="w-4 h-4 text-accent-gold" fill="currentColor">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <p className="font-body text-[10px] font-bold uppercase tracking-wide text-primary">Dr. Khanna</p>
                  <p className="font-body text-[8px] text-slate-500 tracking-wide">Senior Implantologist</p>
                </div>
              </div>

              {/* Google rating floating badge – bottom left */}
              <div className="absolute bottom-5 left-5 flex items-center gap-2 px-3 py-2 rounded-xl bg-white/90 backdrop-blur-md shadow-lg border border-white/50">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="font-body text-[10px] font-bold text-primary">5.0</span>
                <span className="font-body text-[9px] text-slate-500">Google Rating</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ── Bottom wave separator ── */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 48" className="w-full" preserveAspectRatio="none" style={{ height: '48px' }}>
          <path d="M0,48 L0,24 Q360,0 720,24 Q1080,48 1440,24 L1440,48 Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
