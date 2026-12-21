'use client'
import { useEffect, useState } from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'

// Mobile-only bar: Register + WhatsApp. Appears after the hero, hides while the form is on screen.
export default function StickyBar({ whatsapp }: { whatsapp: string }) {
  const [pastHero, setPastHero] = useState(false)
  const [formInView, setFormInView] = useState(false)

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 560)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const form = document.getElementById('register')
    const obs = form ? new IntersectionObserver(([e]) => setFormInView(e.isIntersecting), { threshold: 0.05 }) : null
    if (form && obs) obs.observe(form)
    return () => {
      window.removeEventListener('scroll', onScroll)
      obs?.disconnect()
    }
  }, [])

  const visible = pastHero && !formInView
  return (
    <div className={`wai-sticky ${visible ? 'is-visible' : ''}`} aria-hidden={!visible}>
      <a href="#register" className="wai-sticky-main" tabIndex={visible ? 0 : -1}>
        <span>
          <small>25 Dec – 3 Jan · ₹1,999</small>
          Register now
        </span>
        <ArrowRight size={18} aria-hidden="true" />
      </a>
      <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="wai-sticky-wa" aria-label="WhatsApp enquiry" tabIndex={visible ? 0 : -1}>
        <MessageCircle size={22} aria-hidden="true" />
      </a>
    </div>
  )
}
