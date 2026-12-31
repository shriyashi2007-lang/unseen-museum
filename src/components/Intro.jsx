import { ArrowUpRight } from 'lucide-react'
export default function Intro() {
  return <section className="intro section-pad" id="story">
    <div className="section-index" data-reveal><span>01 — AN INVITATION</span><span>THE MUSEUM / 2026</span></div>
    <div className="intro-grid">
      <div className="intro-heading" data-reveal><p className="eyebrow">A PLACE BETWEEN WORLDS</p><h2>BEYOND WHAT<br/>THE EYE <em>CAN SEE.</em></h2><div className="intro-rule"/><p className="intro-copy">Welcome to a place where forgotten histories, hidden realities and unanswered questions exist beyond the boundaries of ordinary discovery.</p><a className="text-link" href="#collections">DISCOVER OUR PURPOSE <ArrowUpRight size={15}/></a></div>
      <div className="intro-visual" data-image-reveal><div className="architecture-grid" aria-hidden="true"/><div className="intro-visual-art" aria-hidden="true"><span className="intro-visual-art__arch"/><span className="intro-visual-art__light"/><span className="intro-visual-art__dust intro-visual-art__dust--one"/><span className="intro-visual-art__dust intro-visual-art__dust--two"/></div><span className="image-caption">FIG. 001 — THE SPACE BETWEEN WHAT IS AND WHAT IF</span><span className="visual-stamp">TUM<br/>001</span></div>
    </div>
  </section>
}
