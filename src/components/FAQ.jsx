import { useState, useEffect, useRef } from 'react'
import { Plus, Minus } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const faqs = [
  {
    q: 'What are your clinic hours and where are you located?',
    a: 'We are open Monday – Saturday, 9:30 AM to 7:30 PM. Find us at SCO 45, Ground Floor, Main Market, Sector 23-C, Chandigarh – 160023. We are closed on Sundays.',
  },
  {
    q: 'Do I need to book in advance or do you accept walk-ins?',
    a: 'We warmly welcome walk-ins, however we strongly recommend booking in advance to ensure Dr. Khanna has dedicated time for a comprehensive consultation, 3D scanning, and discussion without any waiting.',
  },
  {
    q: 'Are your dental implant procedures truly pain-free?',
    a: 'Yes. We use CBCT 3D scans and computer-guided surgical templates to plan every implant insertion with microscopic precision. Combined with modern local anesthesia and sedation options, our implant procedures involve minimal discomfort and very quick healing.',
  },
  {
    q: 'How do clear aligners compare to traditional braces?',
    a: 'Clear aligners are transparent, removable, and custom-fabricated for your teeth. You eat normally, maintain oral hygiene with ease, and straighten your teeth without visible metal wires. They also require fewer clinical visits — ideal for working professionals.',
  },
  {
    q: 'Do you handle dental emergencies?',
    a: 'Absolutely. We maintain priority emergency buffer slots every day for cases of severe toothache, dental fracture, swelling, or root pain. Call +91 98724 02104 immediately and our team will fast-track your slot.',
  },
  {
    q: 'How effective is your laser teeth whitening?',
    a: 'Our advanced in-office laser whitening protects enamel while lifting deep stains from coffee, tea, and tobacco by up to 8 shades. The entire procedure takes 45–60 minutes in a single sitting, with no post-treatment sensitivity in most patients.',
  },
]

function FAQItem({ faq, idx, open, onToggle }) {
  const contentRef = useRef(null)

  return (
    <div
      className="border rounded-xl overflow-hidden transition-all duration-300"
      style={{ borderColor: open ? 'rgba(197,163,90,0.35)' : 'rgba(11,37,69,0.07)', background: open ? '#fffdf7' : 'white' }}
    >
      <button
        onClick={() => onToggle(idx)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
      >
        <span className="font-body text-sm md:text-base font-semibold text-primary leading-snug">
          {faq.q}
        </span>
        <span
          className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center border transition-all duration-300"
          style={{
            background: open ? '#c5a35a' : 'white',
            borderColor: open ? '#c5a35a' : 'rgba(11,37,69,0.12)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          {open
            ? <Minus className="w-3.5 h-3.5 text-white" />
            : <Plus  className="w-3.5 h-3.5 text-primary/60" />
          }
        </span>
      </button>

      <div
        ref={contentRef}
        className="overflow-hidden transition-all duration-400 ease-in-out"
        style={{ maxHeight: open ? '400px' : '0px', opacity: open ? 1 : 0 }}
      >
        <div className="px-6 pb-5 font-body text-sm leading-relaxed border-t border-slate-100 pt-4" style={{ color: '#4a6080' }}>
          {faq.a}
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)

  const toggle = (i) => setOpenIdx(prev => prev === i ? -1 : i)

  useEffect(() => {
    gsap.fromTo('.faq-item', { y: 30, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: '#faq', start: 'top 80%' },
    })
  }, [])

  return (
    <section id="faq" className="py-24 bg-white overflow-hidden">
      <div className="max-w-3xl mx-auto px-6 md:px-10 xl:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="section-label">Patient Knowledge Base</span>
          <div className="gold-divider mx-auto" />
          <h2 className="font-display text-4xl md:text-5xl font-light text-primary mb-4">
            Frequently Asked{' '}
            <span className="italic font-medium" style={{ color: '#b8922a' }}>Questions</span>
          </h2>
          <p className="font-body text-sm md:text-base leading-relaxed" style={{ color: '#64748b' }}>
            Have questions about treatments, bookings, or safety? Find quick expert answers below.
          </p>
        </div>

        {/* FAQ list */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <FAQItem faq={faq} idx={i} open={openIdx === i} onToggle={toggle} />
            </div>
          ))}
        </div>

        {/* CTA nudge */}
        <div className="mt-12 text-center p-8 rounded-2xl border border-slate-100 bg-slate-50">
          <p className="font-body text-sm text-primary/70 mb-4">
            Still have questions? Our team is happy to help.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="tel:+919872402104" className="btn-navy text-xs py-2.5 px-5">
              Call Us Now
            </a>
            <a
              href="https://wa.me/919872402104?text=Hello%2C%20I%20have%20a%20question%20about%20dental%20treatment."
              target="_blank" rel="noopener noreferrer"
              className="btn-outline text-xs py-2.5 px-5"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
