import { ArrowUpRight } from 'lucide-react'
const collections = [
  { n:'01', title:'THE\nFORGOTTEN', desc:'Lost civilizations, ancient objects and stories buried by time.', tag:'TRACES OF THE PAST', image:'https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?auto=format&fit=crop&w=1400&q=88', alt:'Ancient weathered stone sculpture and archaeological artifact', className:'collection-card--large' },
  { n:'02', title:'THE HUMAN\nMIND', desc:'Explore memories, dreams, consciousness and the mysteries of human perception.', tag:'THE INNER UNIVERSE', image:'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=88', alt:'Surreal fine art painting in a gallery', className:'collection-card--small' },
  { n:'03', title:'BEYOND\nREALITY', desc:'The cosmos, black holes and mysteries of the universe.', tag:'INFINITE FRONTIERS', image:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1400&q=88', alt:'Deep space nebula filled with stars and cosmic dust', className:'collection-card--wide' }
]
export default function Collections() {
  return <section className="collections section-pad" id="collections">
    <div className="section-index" data-reveal><span>02 — THE ARCHIVE</span><span>THREE WORLDS / INFINITE DISCOVERIES</span></div>
    <div className="collections-heading" data-reveal><div><p className="eyebrow">CHOOSE YOUR UNKNOWN</p><h2>EXPLORE THE<br/><em>COLLECTIONS.</em></h2></div><p>Three doors. Three different worlds.<br/>Endless discoveries.</p></div>
    <div className="collection-grid">
      {collections.map((item) => <a href="#exhibitions" className={`collection-card ${item.className}`} key={item.n} data-reveal>
        <div className="collection-image"><img data-parallax="0.08" src={item.image} alt={item.alt} loading="lazy"/><div className="image-shade"/><span className="collection-light" aria-hidden="true"/></div>
        <div className="collection-meta"><span>COLLECTION {item.n}</span><span>{item.tag}</span></div>
        <div className="collection-bottom"><div><h3>{item.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h3><p>{item.desc}</p></div><span className="collection-arrow"><ArrowUpRight size={21}/></span></div>
        <span className="collection-explore">EXPLORE COLLECTION <ArrowUpRight size={14}/></span>
      </a>)}
    </div>
  </section>
}
