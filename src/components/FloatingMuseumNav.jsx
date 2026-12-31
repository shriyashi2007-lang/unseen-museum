import { useEffect, useState } from 'react'

const destinations = [
  { id: 'entrance', label: 'ENTRANCE', section: '.museum-entrance' },
  { id: 'corridor', label: 'THE PASSAGE', section: '.museum-corridor' },
  { id: 'forgotten', label: 'THE FORGOTTEN', section: '.museum-forgotten' },
]

export default function FloatingMuseumNav() {
  const [active, setActive] = useState('entrance')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const sections = destinations.map((destination) => ({ ...destination, element: document.querySelector(destination.section) })).filter((item) => item.element)
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) { setActive(visible.target.id); window.dispatchEvent(new CustomEvent('museum:environment-visit', { detail: { id: visible.target.id } })) }
    }, { rootMargin: '-35% 0px -45% 0px', threshold: [0, .2, .5, .8] })
    sections.forEach(({ element }) => observer.observe(element))
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => { observer.disconnect(); window.removeEventListener('scroll', updateProgress) }
  }, [])

  const navigate = (destination) => {
    const element = document.querySelector(destination.section)
    if (!element) return
    if (window.__museumLenis) window.__museumLenis.scrollTo(element, { offset: -24, duration: 1.35 })
    else element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return <nav className="floating-museum-nav" aria-label="Museum environments">
    <div className="floating-museum-nav__progress" aria-hidden="true"><span style={{ height: `${progress}%` }} /></div>
    <p className="floating-museum-nav__label">THE COLLECTION</p>
    <div className="floating-museum-nav__links">
      {destinations.map((destination, index) => <button key={destination.id} className={active === destination.id ? 'is-active' : ''} onClick={() => navigate(destination)} aria-current={active === destination.id ? 'page' : undefined}>
        <span>{String(index + 1).padStart(2, '0')}</span>{destination.label}
      </button>)}
    </div>
  </nav>
}
