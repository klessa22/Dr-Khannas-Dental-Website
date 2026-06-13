import { useEffect, useState, useRef } from 'react'

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [hidden, setHidden] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [isMobile, setIsMobile] = useState(true)

  const auraRef = useRef({ x: 0, y: 0 })
  const requestRef = useRef(null)

  useEffect(() => {
    // Check if device is mobile/touch
    const checkTouch = () => {
      const touchCapable =
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(max-width: 1024px)').matches

      setIsMobile(touchCapable)
      setHidden(touchCapable)
    }

    checkTouch()
    window.addEventListener('resize', checkTouch)

    if (isMobile) return

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setHidden(false)
    }

    const handleMouseLeave = () => setHidden(true)
    const handleMouseEnter = () => setHidden(false)

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    // Select interactive elements for cursor scale effect
    const addHoverListeners = () => {
      const targets = document.querySelectorAll('a, button, input, textarea, select, .interactive-card, [role="button"]')
      targets.forEach((el) => {
        el.addEventListener('mouseenter', () => setHovered(true))
        el.addEventListener('mouseleave', () => setHovered(false))
      })
    }

    // Run after a short delay to let DOM load fully
    const timer = setTimeout(addHoverListeners, 1000)

    // Mutation Observer to watch for dynamic DOM changes (e.g. after routing or lazy rendering)
    const observer = new MutationObserver(addHoverListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    // Smooth inertia loop for the aura glow
    const animateAura = () => {
      const ease = 0.08 // Aura lag factor
      const currentX = auraRef.current.x
      const currentY = auraRef.current.y
      
      const nextX = currentX + (position.x - currentX) * ease
      const nextY = currentY + (position.y - currentY) * ease

      auraRef.current = { x: nextX, y: nextY }

      const auraEl = document.getElementById('custom-cursor-glow-element')
      if (auraEl) {
        auraEl.style.transform = `translate3d(${nextX}px, ${nextY}px, 0) translate(-50%, -50%)`
      }

      requestRef.current = requestAnimationFrame(animateAura)
    }

    requestRef.current = requestAnimationFrame(animateAura)

    return () => {
      window.removeEventListener('resize', checkTouch)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
      cancelAnimationFrame(requestRef.current)
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [position, isMobile])

  if (isMobile || hidden) return null

  return (
    <>
      {/* Small Gold Dot */}
      <div
        className="custom-cursor-dot"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%) scale(${
            hovered ? 1.5 : 1
          })`,
          backgroundColor: hovered ? '#00b4d8' : '#c5a880',
        }}
      ></div>

      {/* Soft Cyan/Gold Glow */}
      <div
        id="custom-cursor-glow-element"
        className="custom-cursor-glow"
        style={{
          width: hovered ? '180px' : '300px',
          height: hovered ? '180px' : '300px',
          background: hovered
            ? 'radial-gradient(circle, rgba(0, 180, 216, 0.08) 0%, rgba(197, 168, 128, 0.02) 60%, rgba(255, 255, 255, 0) 100%)'
            : 'radial-gradient(circle, rgba(197, 168, 128, 0.08) 0%, rgba(0, 180, 216, 0.02) 60%, rgba(255, 255, 255, 0) 100%)',
        }}
      ></div>
    </>
  )
}
