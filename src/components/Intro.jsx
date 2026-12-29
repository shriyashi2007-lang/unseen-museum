import { ArrowUpRight } from 'lucide-react'
export default function Intro() {
  return <section className="intro section-pad" id="story">
    <div className="section-index" data-reveal><span>01 — AN INVITATION</span><span>THE MUSEUM / 2026</span></div>
    <div className="intro-grid">
      <div className="intro-heading" data-reveal><p className="eyebrow">A PLACE BETWEEN WORLDS</p><h2>BEYOND WHAT<br/>THE EYE <em>CAN SEE.</em></h2><div className="intro-rule"/><p className="intro-copy">Welcome to a place where forgotten histories, hidden realities and unanswered questions exist beyond the boundaries of ordinary discovery.</p><a className="text-link" href="#collections">DISCOVER OUR PURPOSE <ArrowUpRight size={15}/></a></div>
      <div className="intro-visual" data-image-reveal><div className="architecture-grid" aria-hidden="true"/><img data-parallax="0.12" src="https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1300&q=85" alt="Sculptural artwork in a dimly lit art museum" loading="lazy"/><span className="floating-artifact artifact-bust" aria-hidden="true">◒</span><span className="floating-artifact artifact-orb" aria-hidden="true">◌</span><span className="image-caption">FIG. 001 — THE SPACE BETWEEN WHAT IS AND WHAT IF</span><span className="visual-stamp">TUM<br/>001</span></div>
    </div>
  </section>
}
