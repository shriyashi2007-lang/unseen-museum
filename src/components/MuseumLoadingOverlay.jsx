import { useEffect, useState } from 'react'

const copy = { entrance: 'Preparing the Grand Entrance...', passage: 'Revealing the forgotten path...', forgotten: 'Unearthing fragments of history...' }

export default function MuseumLoadingOverlay() {
  const [state, setState] = useState({ visible: false, environment: 'entrance', progress: 0, error: false })
  useEffect(() => { const onLoading = (event) => setState((current) => ({ ...current, ...event.detail, visible: event.detail.active })); window.addEventListener('museum:loading', onLoading); return () => window.removeEventListener('museum:loading', onLoading) }, [])
  if (!state.visible) return null
  const reliableProgress = Number.isFinite(state.progress) && state.progress > 0 ? Math.round(state.progress) : null
  return <div className="museum-loading-overlay" role="status" aria-live="polite"><div className="museum-loading-overlay__mark" aria-hidden="true"><span /><span /><span /></div><p className="eyebrow">THE UNSEEN MUSEUM</p><h2>Preserving stories<br /><em>beyond time.</em></h2><p className="museum-loading-overlay__message">{state.error ? 'A fragment could not be revealed.' : copy[state.environment]}</p><div className="museum-loading-overlay__bar"><span style={{ width: reliableProgress === null ? '18%' : `${reliableProgress}%` }} /></div><p className="museum-loading-overlay__percent">{state.error ? 'Please continue' : reliableProgress === null ? 'Preparing the collection' : `${reliableProgress}%`}</p></div>
}
