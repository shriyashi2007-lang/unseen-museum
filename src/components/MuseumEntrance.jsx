import { Canvas } from '@react-three/fiber'
import { useState } from 'react'
import * as THREE from 'three'
import EntranceScene from './entrance/EntranceScene'

const exhibits = {
  facet: { name: 'SPIRIT OF LIFE', description: 'A sculptural study titled Spirit of Life.' },
  sphere: { name: 'MERCURY ABOUT TO KILL ARGOS', description: 'Bertel Thorvaldsen’s mythological subject depicts Mercury preparing to kill Argos. This digital model is not the original sculpture.' },
  sphereRight: { name: 'ZEUS', description: 'Zeus is the principal god of Greek mythology, associated with the sky, thunder and kingship. This model is presented as a sculpture study.' },
}
const entranceCanvasDiagnosticDisabled = false

export default function MuseumEntrance() {
  const [selected, setSelected] = useState(null)
  const reset = () => setSelected(null)

  return <section className="museum-entrance" id="entrance"><div className="museum-copy" data-reveal><p className="eyebrow">01 — THE ENTRANCE HALL</p><h2>STEP INTO<br /><em>THE UNKNOWN.</em></h2><p>Scroll to approach the first chamber, or enter a quiet guided tour through the architecture.</p><button onClick={reset}>RESET VIEW <span>↗</span></button></div><div className="museum-canvas" aria-label="Interactive 3D museum entrance hall">{entranceCanvasDiagnosticDisabled ? <div style={{ height: '100%', display: 'grid', placeItems: 'center', color: '#8c7b64', fontSize: '10px', letterSpacing: '.18em' }}>ENTRANCE HALL DIAGNOSTIC TEST</div> : <Canvas frameloop="demand" dpr={1} performance={{ min: 0.5 }} gl={{ antialias: false, powerPreference: 'high-performance' }} camera={{ position: [0, 2.8, 11.8], fov: 34 }} onCreated={({ gl }) => { gl.setClearColor('#070706', 1); gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.3; gl.outputColorSpace = THREE.SRGBColorSpace }}><EntranceScene selected={selected} onSelect={setSelected} /></Canvas>}<span className="museum-canvas-label">LIVE ARCHITECTURAL STUDY / Nº 001</span>{selected && <aside className="artifact-panel"><button aria-label="Close exhibit information" onClick={reset}>×</button><p className="eyebrow">ROOM 01 — THE FORGOTTEN</p><h3>{exhibits[selected].name}</h3><p>{exhibits[selected].description}</p><span>SCULPTURAL STUDY / 00{selected === 'facet' ? '1' : selected === 'sphere' ? '2' : '3'}</span></aside>}</div></section>
}
