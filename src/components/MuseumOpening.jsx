import { useEffect, useState } from 'react'

const INTRO_KEY = 'unseen-museum-intro-seen'

export default function MuseumOpening() {
  const [visible, setVisible] = useState(() => sessionStorage.getItem(INTRO_KEY) !== 'true')
  const [leaving, setLeaving] = useState(false)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => { if (visible) document.body.classList.add('museum-intro-active'); return () => document.body.classList.remove('museum-intro-active') }, [visible])
  const enter = () => { sessionStorage.setItem(INTRO_KEY, 'true'); if (reducedMotion) { setVisible(false); return }; setLeaving(true); window.setTimeout(() => setVisible(false), 1100) }
  if (!visible) return null
  return <div className={`museum-opening${leaving ? ' is-leaving' : ''}`} role="dialog" aria-label="Museum introduction"><div className="museum-opening__architecture" aria-hidden="true"><span className="museum-opening__door museum-opening__door--left" /><span className="museum-opening__door museum-opening__door--right" /><span className="museum-opening__lintel" /><span className="museum-opening__light" /><span className="museum-opening__dust museum-opening__dust--one" /><span className="museum-opening__dust museum-opening__dust--two" /><span className="museum-opening__dust museum-opening__dust--three" /></div><div className="museum-opening__content"><p className="eyebrow">AN ARCHIVE OF THE UNEXPLAINED</p><h1>THE UNSEEN<br /><em>MUSEUM.</em></h1><p className="museum-opening__subtitle">A JOURNEY THROUGH LOST HISTORY</p><p className="museum-opening__intro">Some stories were never meant to be forgotten.</p><button className="museum-opening__enter" onClick={enter}>ENTER THE MUSEUM <span>↗</span></button><button className="museum-opening__skip" onClick={enter}>SKIP INTRO</button></div></div>
}
