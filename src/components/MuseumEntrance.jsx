import { Canvas } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import EntranceScene from './entrance/EntranceScene'
import { requestMuseumAudio } from './MuseumAudioGuide'
import { publishArtifactSelection } from './VisitorCollection'

const exhibits = {
  facet: { name: 'SPIRIT OF LIFE', period: 'Period unknown', date: 'Date unknown', origin: 'Origin unknown', material: 'Sculptural model material', significance: 'A sculptural study titled Spirit of Life.' },
  sphere: { name: 'MERCURY ABOUT TO KILL ARGOS', period: 'Neoclassical subject', date: 'Date of this model unknown', origin: 'Mythological subject from Greek tradition', material: 'Model material as supplied', significance: 'Bertel Thorvaldsen’s composition depicts Mercury preparing to kill Argos. This is a digital model, not the original artwork.' },
  sphereRight: { name: 'ZEUS', period: 'Greek mythological subject', date: 'Date of this model unknown', origin: 'Ancient Greek mythology', material: 'Model material as supplied', significance: 'Zeus is the principal god of Greek mythology, associated with the sky, thunder and kingship. This model is presented as a sculpture study.' },
}
const entranceCanvasDiagnosticDisabled = false

export default function MuseumEntrance() {
  const [selected, setSelected] = useState(null)
  const [transitionProgress, setTransitionProgress] = useState(0)
  const section = useRef(null)
  const reset = () => setSelected(null)
  useEffect(() => { if (selected) { requestMuseumAudio(selected); publishArtifactSelection(selected) } }, [selected])
  useEffect(() => { const update = () => { if (!section.current) return; const rect = section.current.getBoundingClientRect(); setTransitionProgress(THREE.MathUtils.clamp((window.innerHeight - rect.top) / (rect.height + window.innerHeight), 0, 1)) }; update(); window.addEventListener('scroll', update, { passive: true }); return () => window.removeEventListener('scroll', update) }, [])

  return <section ref={section} className="museum-entrance" id="entrance"><div className="museum-copy" data-reveal><p className="eyebrow">01 — THE ENTRANCE HALL</p><h2>STEP INTO<br /><em>THE UNKNOWN.</em></h2><p>Scroll to approach the first chamber, or enter a quiet guided tour through the architecture.</p><button onClick={reset}>RESET VIEW <span>↗</span></button></div><div className="museum-canvas" aria-label="Interactive 3D museum entrance hall">{entranceCanvasDiagnosticDisabled ? <div style={{ height: '100%', display: 'grid', placeItems: 'center', color: '#8c7b64', fontSize: '10px', letterSpacing: '.18em' }}>ENTRANCE HALL DIAGNOSTIC TEST</div> : <Canvas frameloop="demand" dpr={1} performance={{ min: 0.5 }} gl={{ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: true }} camera={{ position: [0, 2.8, 11.8], fov: 34 }} onCreated={({ gl }) => { gl.setClearColor('#070706', 1); gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.3; gl.outputColorSpace = THREE.SRGBColorSpace }}><EntranceScene selected={selected} onSelect={setSelected} transitionProgress={transitionProgress} /></Canvas>}<span className="museum-canvas-label">LIVE ARCHITECTURAL STUDY / Nº 001</span>{selected && <aside className="artifact-panel"><button aria-label="Close exhibit information" onClick={reset}>×</button><p className="eyebrow">EXHIBIT STUDY</p><h3>{exhibits[selected].name}</h3><p className="artifact-period">{exhibits[selected].period}</p><dl><div><dt>DATE</dt><dd>{exhibits[selected].date}</dd></div><div><dt>ORIGIN</dt><dd>{exhibits[selected].origin}</dd></div><div><dt>MATERIAL</dt><dd>{exhibits[selected].material}</dd></div></dl><p>{exhibits[selected].significance}</p><button className="artifact-back" onClick={reset}>BACK TO GALLERY <span>↗</span></button></aside>}</div></section>
}
