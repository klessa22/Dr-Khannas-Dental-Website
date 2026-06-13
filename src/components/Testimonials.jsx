import { Star } from 'lucide-react'

const CLINIC_WA_LINK = 'https://g.page/r/dr-khannas-dental-clinic'

const reviews = [
  { name: 'Rohan Sharma',     role: 'Dental Implant Patient',    rating: 5, text: 'Dr. Khanna made my implant journey completely pain-free. The 3D planning was remarkable, and the final result looks and feels completely natural. Truly world-class service.' },
  { name: 'Pooja Malhotra',   role: 'Smile Design Client',       rating: 5, text: 'My smile makeover transformed my confidence. The custom veneers look so natural — family didn\'t even realise I had work done. The clinic itself feels like a premium wellness experience.' },
  { name: 'Vikramjit Singh',  role: 'Clear Aligner Patient',     rating: 5, text: 'The digital progress check-ins were convenient and the aligners are so comfortable I forget I\'m wearing them. Very professional team, prompt scheduling, and spotless clinic.' },
  { name: 'Dr. Neha Gupta',   role: 'Root Canal Patient',        rating: 5, text: 'As a doctor myself, I am very particular about sterilization standards. Dr. Khanna\'s protocols are impeccable. My single-visit root canal was quick, painless, and clinically precise.' },
  { name: 'Amit Bansal',      role: 'Teeth Whitening Client',    rating: 5, text: 'Years of tea and coffee stains, gone in under an hour. The laser whitening treatment was so comfortable — I watched a show during the entire session! Incredibly satisfied with the result.' },
  { name: 'Jaspreet Kaur',    role: 'Cosmetic Contouring',       rating: 5, text: 'Dr. Khanna walked me through everything on the digital screen beforehand — no surprises, no hidden charges. The staff were warm and attentive throughout. Highly recommend!' },
]

function ReviewCard({ r }) {
  return (
    <div
      className="w-[360px] shrink-0 bg-white border border-slate-100 rounded-2xl p-7 flex flex-col justify-between shadow-sm"
      style={{ transition: 'box-shadow 0.3s' }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = '0 12px 32px -8px rgba(11,37,69,0.1)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = ''}
    >
      <div>
        <div className="flex gap-1 mb-4">
          {[...Array(r.rating)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
        </div>
        <p className="font-body text-sm leading-relaxed italic mb-6" style={{ color: '#3d5a77' }}>
          "{r.text}"
        </p>
      </div>
      <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
        <div className="w-10 h-10 rounded-full flex items-center justify-center font-display text-white font-semibold text-base shrink-0"
          style={{ background: 'linear-gradient(135deg, #0b2545, #163872)' }}>
          {r.name[0]}
        </div>
        <div>
          <p className="font-body text-sm font-semibold text-primary leading-tight">{r.name}</p>
          <p className="font-body text-[9px] tracking-widest uppercase text-accent-gold-dark font-semibold mt-0.5">{r.role}</p>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const row1 = [...reviews.slice(0, 3), ...reviews.slice(0, 3)]
  const row2 = [...reviews.slice(3),    ...reviews.slice(3)]

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      {/* Ambient glow */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-8 mb-14 text-center">
        <span className="section-label">Patient Experiences</span>
        <div className="gold-divider mx-auto" />
        <h2 className="font-display text-4xl md:text-5xl font-light text-primary mb-4">
          Trusted by Chandigarh's{' '}
          <span className="italic font-medium" style={{ color: '#b8922a' }}>Families & Professionals</span>
        </h2>
        <p className="font-body text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-10" style={{ color: '#64748b' }}>
          Real voices from real patients who trusted us with their smiles. All reviews are Google-verified.
        </p>

        {/* Google trust card */}
        <a
          href={CLINIC_WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-col items-center gap-2 px-8 py-5 rounded-2xl border border-slate-200 bg-slate-50 hover:border-accent-gold/40 hover:shadow-md transition-all duration-300 mb-2"
        >
          <div className="flex items-center gap-3">
            <span className="font-display text-3xl font-bold text-primary">5.0</span>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
            </div>
          </div>
          <span className="font-body text-xs text-slate-500">
            <strong className="text-primary font-semibold">77 verified Google reviews</strong> · View on Google →
          </span>
        </a>
      </div>

      {/* Marquee row 1 */}
      <div
        className="flex gap-5 mb-5 w-max"
        style={{ animation: 'marquee 40s linear infinite' }}
        onMouseEnter={e => e.currentTarget.style.animationPlayState = 'paused'}
        onMouseLeave={e => e.currentTarget.style.animationPlayState = 'running'}
      >
        {row1.map((r, i) => <ReviewCard key={i} r={r} />)}
      </div>

      {/* Marquee row 2 */}
      <div
        className="flex gap-5 w-max"
        style={{ animation: 'marqueeR 40s linear infinite' }}
        onMouseEnter={e => e.currentTarget.style.animationPlayState = 'paused'}
        onMouseLeave={e => e.currentTarget.style.animationPlayState = 'running'}
      >
        {row2.map((r, i) => <ReviewCard key={i} r={r} />)}
      </div>
    </section>
  )
}
