import { useState, useEffect } from 'react'
import { MapPin, Phone, MessageSquare, Clock, CheckCircle } from 'lucide-react'

const today = new Date().toISOString().split('T')[0]

export default function ContactForm() {
  const [form, setForm]       = useState({ name: '', phone: '', service: '', date: '', time: '', notes: '' })
  const [errors, setErrors]   = useState({})
  const [submitted, setSubmitted] = useState(false)

  // Listen for service pre-selection from Services section
  useEffect(() => {
    const onSelect = (e) => setForm(p => ({ ...p, service: e.detail }))
    window.addEventListener('selectService', onSelect)
    return () => window.removeEventListener('selectService', onSelect)
  }, [])

  const set = (field) => (e) => {
    setForm(p => ({ ...p, [field]: e.target.value }))
    setErrors(p => ({ ...p, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim())  e.name    = 'Full name is required'
    if (!form.phone.trim()) e.phone   = 'Phone number is required'
    else if (!/^\+?[0-9]{10,15}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid phone number'
    if (!form.service)      e.service = 'Please select a treatment'
    if (!form.date)         e.date    = 'Preferred date is required'
    if (!form.time)         e.time    = 'Please select a time slot'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const msg = `Hello, Dr. Khanna's Advance Dental Care team,

I would like to book a dental appointment. Here are my details:

• Name:      ${form.name.trim()}
• Phone:     ${form.phone.trim()}
• Treatment: ${form.service}
• Date:      ${form.date}
• Time Slot: ${form.time}${form.notes.trim() ? `\n• Notes:     ${form.notes.trim()}` : ''}

Please confirm my appointment. Thank you!`

    window.open(`https://wa.me/919872402104?text=${encodeURIComponent(msg)}`, '_blank')
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setForm({ name: '', phone: '', service: '', date: '', time: '', notes: '' })
    }, 4000)
  }

  const inputClass = (f) =>
    `w-full bg-white border rounded-xl py-3 px-4 font-body text-sm text-primary placeholder:text-slate-400 focus:outline-none transition-all duration-300 ${
      errors[f] ? 'border-red-400 focus:border-red-400' : 'border-slate-200 focus:border-accent-gold'
    }`

  return (
    <section id="contact" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">

          {/* ── Left column: Info ── */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-8">
            <div>
              <span className="section-label">Location & Booking</span>
              <div className="gold-divider" />
              <h2 className="font-display text-4xl md:text-5xl font-light text-primary leading-tight mb-4">
                Schedule Your{' '}
                <span className="italic font-medium" style={{ color: '#b8922a' }}>Dental Slot</span>
              </h2>
              <p className="font-body text-[0.95rem] leading-relaxed" style={{ color: '#4a6080' }}>
                Fill in your details to instantly compose a booking request. We'll confirm your slot on WhatsApp within minutes.
              </p>
            </div>

            {/* Clinic details */}
            <div className="rounded-2xl border border-slate-100 bg-slate-50/60 overflow-hidden divide-y divide-slate-100">
              {[
                { Icon: MapPin,        label: 'Clinic Address', content: 'SCO 45, Ground Floor, Main Market\nSector 23-C, Chandigarh – 160023', href: 'https://maps.google.com/?q=Sector+23-C+Market+Chandigarh' },
                { Icon: Phone,         label: 'Phone / Helpline', content: '+91 98724 02104', href: 'tel:+919872402104' },
                { Icon: MessageSquare, label: 'WhatsApp Chat', content: '+91 98724 02104', href: 'https://wa.me/919872402104' },
                { Icon: Clock,         label: 'Clinic Hours', content: 'Mon – Sat: 9:30 AM – 7:30 PM\n(Closed on Sundays)', href: null },
              ].map(({ Icon, label, content, href }, i) => (
                <div key={i} className="flex items-start gap-4 p-5">
                  <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-accent-gold" />
                  </div>
                  <div>
                    <p className="font-body text-[9px] tracking-[0.18em] uppercase text-slate-500 font-semibold mb-1">{label}</p>
                    {href
                      ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                          className="font-body text-xs text-primary font-medium hover:text-accent-gold-dark transition-colors whitespace-pre-line">
                          {content}
                        </a>
                      : <p className="font-body text-xs text-primary font-medium whitespace-pre-line">{content}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm h-44 relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.3475284050857!2d76.76189917631317!3d30.737402674582155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed150dd3f6ad%3A0xf62a3ea4274c5d57!2sSector%2023-C%20Market!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale"
                style={{ filter: 'grayscale(1) opacity(0.85)' }}
                allowFullScreen="" loading="lazy" title="Clinic location"
              />
            </div>
          </div>

          {/* ── Right column: Form ── */}
          <div className="lg:col-span-7">
            <div
              className="rounded-[2rem] p-8 md:p-10 border border-slate-100 relative overflow-hidden"
              style={{ background: 'linear-gradient(145deg, #f8faff 0%, #fdfcf8 100%)' }}
            >
              {/* Ambient glow */}
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(197,163,90,0.08) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />

              <h3 className="font-display text-2xl font-light text-primary mb-1">Book an Appointment</h3>
              <p className="font-body text-xs text-slate-500 mb-7">Complete the form below — your details will open a WhatsApp chat directly with our reception team.</p>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-emerald-500" />
                  </div>
                  <p className="font-display text-xl text-primary">Booking Request Sent!</p>
                  <p className="font-body text-sm text-slate-500 max-w-xs">
                    WhatsApp has opened with your pre-filled details. Our team will confirm your slot shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>

                  {/* Name */}
                  <div>
                    <label className="block font-body text-[10px] tracking-[0.18em] uppercase text-slate-500 font-semibold mb-1.5">Full Name</label>
                    <input type="text" value={form.name} onChange={set('name')} placeholder="e.g. Rohan Sharma" className={inputClass('name')} />
                    {errors.name && <p className="font-body text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>

                  {/* Phone + Service */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-body text-[10px] tracking-[0.18em] uppercase text-slate-500 font-semibold mb-1.5">Phone Number</label>
                      <input type="tel" value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" className={inputClass('phone')} />
                      {errors.phone && <p className="font-body text-xs text-red-500 mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="block font-body text-[10px] tracking-[0.18em] uppercase text-slate-500 font-semibold mb-1.5">Treatment</label>
                      <select value={form.service} onChange={set('service')} className={inputClass('service')}>
                        <option value="">Select treatment</option>
                        {['Smile Designing','Dental Implants','Clear Aligners','Root Canal Treatment','Cosmetic Dentistry','Teeth Whitening','Crowns & Bridges','Dental Cleaning','General Consultation'].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      {errors.service && <p className="font-body text-xs text-red-500 mt-1">{errors.service}</p>}
                    </div>
                  </div>

                  {/* Date + Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-body text-[10px] tracking-[0.18em] uppercase text-slate-500 font-semibold mb-1.5">Preferred Date</label>
                      <input type="date" value={form.date} onChange={set('date')} min={today} className={inputClass('date')} />
                      {errors.date && <p className="font-body text-xs text-red-500 mt-1">{errors.date}</p>}
                    </div>
                    <div>
                      <label className="block font-body text-[10px] tracking-[0.18em] uppercase text-slate-500 font-semibold mb-1.5">Time Slot</label>
                      <select value={form.time} onChange={set('time')} className={inputClass('time')}>
                        <option value="">Select slot</option>
                        <option value="Morning (10:00 AM – 1:00 PM)">Morning (10:00 AM – 1:00 PM)</option>
                        <option value="Afternoon (2:00 PM – 5:00 PM)">Afternoon (2:00 PM – 5:00 PM)</option>
                        <option value="Evening (5:00 PM – 7:30 PM)">Evening (5:00 PM – 7:30 PM)</option>
                      </select>
                      {errors.time && <p className="font-body text-xs text-red-500 mt-1">{errors.time}</p>}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block font-body text-[10px] tracking-[0.18em] uppercase text-slate-500 font-semibold mb-1.5">Notes / Concerns (Optional)</label>
                    <textarea
                      value={form.notes} onChange={set('notes')}
                      placeholder="Describe your concern or any special requests..."
                      rows={3}
                      style={{ resize: 'none' }}
                      className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 font-body text-sm text-primary placeholder:text-slate-400 focus:outline-none focus:border-accent-gold transition-all duration-300"
                    />
                  </div>

                  {/* Submit */}
                  <button type="submit" className="btn-gold w-full justify-center py-4">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
                    </svg>
                    Send Booking Request via WhatsApp
                  </button>

                  <p className="text-center font-body text-[10px] text-slate-400">
                    Your details are only shared with Dr. Khanna's team to confirm your booking.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
