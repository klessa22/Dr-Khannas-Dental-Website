import { useEffect, useState } from 'react'
import { gsap } from 'gsap'

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const counter = { val: 0 }
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to('.preloader-wrap', {
          y: '-100%',
          duration: 0.9,
          ease: 'power4.inOut',
          onComplete,
        })
      },
    })

    tl.to(counter, {
      val: 100,
      duration: 2.2,
      ease: 'power2.inOut',
      onUpdate: () => setProgress(Math.floor(counter.val)),
    })

    gsap.fromTo('.preloader-logo', { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.1, ease: 'power3.out' })
    gsap.fromTo('.preloader-name', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 0.25, ease: 'power3.out' })
    gsap.fromTo('.preloader-sub',  { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, delay: 0.4,  ease: 'power3.out' })
    gsap.fromTo('.preloader-tag',  { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.6,  ease: 'power3.out' })

    return () => tl.kill()
  }, [onComplete])

  return (
    <div
      className="preloader-wrap fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: '#061529' }}
    >
      {/* Background radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(197,163,90,0.08) 0%, transparent 70%)' }}
      />

      <div className="flex flex-col items-center text-center max-w-sm z-10">
        {/* Logo emblem */}
        <div className="preloader-logo relative mb-7">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ border: '1px solid rgba(197,163,90,0.3)', background: 'rgba(11,37,69,0.6)', backdropFilter: 'blur(12px)', boxShadow: '0 0 24px rgba(197,163,90,0.12)' }}
          >
            <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none">
              <path
                d="M20 4C13.4 4 11 8.2 11 12c0 7.5 4 10 4 16.5 0 4.5-2.5 7.5-2.5 7.5H15s1.5-.5 1.5-3-1-4 0-4 1.5 3 3.5 3 1.5-4 1.5-4-1-3.5 0-3.5 1.5 2 1.5 3.5-1 4 1 4h2.5s-2.5-3-2.5-7.5c0-6.5 4-9 4-16.5 0-3.8-2.4-8-6-8z"
                stroke="#c5a35a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
              />
            </svg>
          </div>
          {/* Rotating dashed ring */}
          <div
            className="absolute -inset-3 rounded-full"
            style={{ border: '1px dashed rgba(197,163,90,0.18)', animation: 'spin 36s linear infinite' }}
          />
        </div>

        {/* Brand text */}
        <h1 className="preloader-name font-display text-3xl md:text-4xl tracking-[0.18em] font-medium mb-1" style={{ color: '#c5a35a' }}>
          DR. KHANNA'S
        </h1>
        <p className="preloader-sub font-body text-[10px] tracking-[0.32em] uppercase mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>
          Advance Dental Care
        </p>

        {/* Progress bar */}
        <div className="w-40 mb-2" style={{ height: '1px', background: 'rgba(255,255,255,0.1)', borderRadius: '99px', overflow: 'hidden' }}>
          <div
            className="h-full rounded-full"
            style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #c5a35a, #e8d5a3)', transition: 'width 0.15s ease' }}
          />
        </div>
        <span className="font-body text-[10px] tracking-widest" style={{ color: 'rgba(197,163,90,0.6)' }}>
          {progress}%
        </span>
      </div>

      {/* Bottom tagline */}
      <div
        className="preloader-tag absolute bottom-8 font-body text-[9px] tracking-[0.4em] uppercase"
        style={{ color: 'rgba(255,255,255,0.25)' }}
      >
        Precision · Technology · Compassion
      </div>
    </div>
  )
}
