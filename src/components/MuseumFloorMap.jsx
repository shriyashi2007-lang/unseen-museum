import { useEffect, useState } from 'react'

const rooms = [
  { id: 'entrance', label: 'ROOM 01', name: 'THE ENTRANCE', description: 'A monumental hall of columns and first encounters.', section: '.museum-entrance' },
  { id: 'corridor', label: 'ROOM 02', name: 'THE PASSAGE', description: 'A long architectural threshold into the collection.', section: '.museum-corridor' },
  { id: 'forgotten', label: 'ROOM 03', name: 'THE FORGOTTEN', description: 'A quiet gallery of fragments carried through time.', section: '.museum-forgotten' },
]

export default function MuseumFloorMap() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('entrance')
  const [selected, setSelected] = useState(null)
  useEffect(() => { const observer = new IntersectionObserver((entries) => { const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (visible) setActive(visible.target.id) }, { rootMargin: '-35% 0px -45% 0px', threshold: [.2, .5, .8] }); rooms.forEach((room) => { const element = document.querySelector(room.section); if (element) observer.observe(element) }); return () => observer.disconnect() }, [])
  const goTo = (room) => { const element = document.querySelector(room.section); if (!element) return; setSelected(room.id); if (window.__museumLenis) window.__museumLenis.scrollTo(element, { offset: -24, duration: 1.35 }); else element.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const current = rooms.find((room) => room.id === (selected || active)) || rooms[0]
  return <div className={`museum-floor-map${open ? ' is-open' : ''}`}>
    {!open && <button className="museum-floor-map__toggle" onClick={() => setOpen(true)} aria-label="Open museum floor map"><span className="museum-floor-map__mini-lines" />MAP</button>}
    {open && <div className="museum-floor-map__panel" role="dialog" aria-label="Museum floor map"><button className="museum-floor-map__close" onClick={() => setOpen(false)} aria-label="Close museum floor map">×</button><p className="eyebrow">ARCHITECTURAL PLAN / 01—03</p><h2>MUSEUM<br /><em>FLOOR MAP</em></h2><svg className="museum-floor-map__svg" viewBox="0 0 420 170" role="img" aria-label="Three connected museum rooms"><path className="museum-floor-map__route" d="M55 85 H365" /><g className={active === 'entrance' ? 'is-current' : ''} onClick={() => goTo(rooms[0])}><rect x="20" y="45" width="92" height="80" /><path d="M38 105V65M57 105V65M76 105V65M95 105V65" /><text x="66" y="143">01</text></g><g className={active === 'corridor' ? 'is-current' : ''} onClick={() => goTo(rooms[1])}><rect x="147" y="60" width="126" height="50" /><path d="M165 60V110M190 60V110M215 60V110M240 60V110M265 60V110" /><text x="210" y="143">02</text></g><g className={active === 'forgotten' ? 'is-current' : ''} onClick={() => goTo(rooms[2])}><rect x="308" y="45" width="92" height="80" /><path d="M326 65h56M326 83h56M326 101h56" /><text x="354" y="143">03</text></g></svg><div className="museum-floor-map__details"><p className="eyebrow">{current.label} / {current.id === active ? 'CURRENT POSITION' : 'SELECTED ROOM'}</p><h3>{current.name}</h3><p>{current.description}</p><button onClick={() => goTo(current)}>ENTER {current.label} <span>↗</span></button></div><div className="museum-floor-map__legend"><span className="is-dot" />VISITOR POSITION <span className="is-line" />ROUTE</div></div>}
  </div>
}
