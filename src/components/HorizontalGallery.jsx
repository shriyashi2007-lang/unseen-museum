import { useEffect, useState } from 'react'
const exhibits = [
  { id:'EX. 001', title:'THE SILENT\nKINGDOM', era:'A CIVILIZATION LOST TO TIME', image:'https://images.unsplash.com/photo-1606293926075-69a00db4f1a5?auto=format&fit=crop&w=1500&q=88', alt:'Ancient monumental stone ruins' },
  { id:'EX. 002', title:'DREAMS OF\nTHE DEEP', era:'A STUDY OF THE SUBCONSCIOUS', image:'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1500&q=88', alt:'Dark ocean waves under an atmospheric sky' },
  { id:'EX. 003', title:'THE OTHER\nSIDE OF LIGHT', era:'AN ATLAS OF THE COSMOS', image:'https://images.unsplash.com/photo-1464802686167-b939a6910659?auto=format&fit=crop&w=1500&q=88', alt:'Vast field of stars in a deep night sky' },
  { id:'EX. 004', title:'OBJECTS OF\nREMEMBRANCE', era:'FRAGMENTS OF HUMAN HISTORY', image:'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1500&q=88', alt:'Atmospheric classical art and artifacts' }
]
export default function HorizontalGallery() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const update = () => { const el = document.querySelector('.horizontal-gallery'); if (!el || window.innerWidth <= 760) return; const max = el.offsetHeight - window.innerHeight; setProgress(Math.min(100, Math.max(0, ((window.scrollY - el.offsetTop) / Math.max(max, 1)) * 100))) }
    window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  return <section className="horizontal-gallery" id="exhibitions">
    <div className="gallery-heading"><p className="eyebrow">03 — SELECTED EXHIBITIONS</p><h2>A JOURNEY THROUGH<br/><em>THE UNKNOWN.</em></h2><span className="gallery-count">SCROLL TO TRAVEL&nbsp;&nbsp; ↓</span></div>
    <div className="gallery-track">{exhibits.map((ex, i) => <article className="gallery-panel" key={ex.id}><img src={ex.image} alt={ex.alt} loading="lazy"/><div className="gallery-panel-shade"/><div className="gallery-panel-info"><span>{ex.id} / 0{i + 1}</span><h3>{ex.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h3><p>{ex.era}</p></div><span className="gallery-panel-mark">THE UNSEEN MUSEUM</span></article>)}</div>
    <div className="gallery-progress"><span>01</span><div><i style={{ width: `${progress}%` }}/></div><span>04</span></div>
  </section>
}
