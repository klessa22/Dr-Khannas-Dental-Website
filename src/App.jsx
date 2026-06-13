import { useState, useEffect } from 'react'
import SmoothScroll from './components/SmoothScroll'
import CustomCursor from './components/CustomCursor'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import WhyChooseUs from './components/WhyChooseUs'
import Services from './components/Services'
import Technology from './components/Technology'
import PatientJourney from './components/PatientJourney'
import BeforeAfter from './components/BeforeAfter'
import Testimonials from './components/Testimonials'
import Gallery from './components/Gallery'
import FAQ from './components/FAQ'
import WhatsAppFAB from './components/WhatsAppFAB'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

function App() {
  const [loading, setLoading] = useState(true)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    // Scroll progress bar logic
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100
        setScrollProgress(currentProgress)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (loading) {
    return <Preloader onComplete={() => setLoading(false)} />
  }

  return (
    <SmoothScroll>
      {/* Luxury cursor glow follower */}
      <CustomCursor />

      {/* Screen top scroll progress indicator */}
      <div
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Page scroll progress"
        className="fixed top-0 left-0 h-[2px] z-[9999] bg-gradient-to-r from-accent-cyan via-accent-gold to-accent-gold-light pointer-events-none"
        style={{ width: `${scrollProgress}%`, transition: 'width 0.1s ease' }}
      />

      <div className="flex flex-col min-h-screen bg-bg-light">
        {/* Navigation bar */}
        <Navbar />

        {/* Content sections */}
        <main className="flex-grow">
          {/* Hero Slider/Branding */}
          <Hero />

          {/* About & Doctor timeline */}
          <About />

          {/* Specialized treatments grid */}
          <Services />

          {/* High-end tech highlights */}
          <Technology />

          {/* Interactive horizontal journey */}
          <PatientJourney />

          {/* Draggable before/after smile comparison */}
          <BeforeAfter />

          {/* Why choose us clinical values */}
          <WhyChooseUs />

          {/* Filterable clinic photo gallery */}
          <Gallery />

          {/* Patient reviews auto-scrolling marquee */}
          <Testimonials />

          {/* Accordion FAQ list */}
          <FAQ />

          {/* Booking form with WhatsApp routing */}
          <ContactForm />
        </main>

        {/* Floating WhatsApp CTA */}
        <WhatsAppFAB />

        {/* Footer info & socials */}
        <Footer />
      </div>
    </SmoothScroll>
  )
}

export default App
