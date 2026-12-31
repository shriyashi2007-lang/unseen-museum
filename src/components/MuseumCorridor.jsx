import { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, useGLTF, useTexture } from '@react-three/drei'
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js'
import * as THREE from 'three'
import MuseumProgressBridge from './MuseumProgressBridge'
import useSharedCameraControl from '../camera/useSharedCameraControl'

const bronze = '#8c6843'
const stone = '#292522'
const passageStage3Enabled = false
export const sharedKTX2Loader = new KTX2Loader().setTranscoderPath('/basis/')

const passageAssets = {
  colonnade: '/models/passage/architecture/ruined-colonnade-v1-lod0.glb',
  beam: '/models/passage/architecture/doric-entablature-beam-v1-lod0.glb',
  arch: '/models/passage/architecture/roman-triumphal-arch-three-passages-generic.glb',
  relief: '/models/passage/wall-reliefs/model.glb',
  reliefAlt: '/models/passage/wall-reliefs/model%20(1).glb',
  torch: '/models/passage/decorations/2005.52_grave_stele_relief.glb',
  sconce: '/models/passage/decorations/polyhaven-industrial-wall-sconce.glb',
}

function PassageAsset({ path, position, maxHeight = 4, rotation = [0, 0, 0], scale = 1 }) {
  const { gl } = useThree()
  const extendLoader = useCallback((loader) => {
    sharedKTX2Loader.detectSupport(gl)
    loader.setKTX2Loader(sharedKTX2Loader)
  }, [gl])
  const { scene } = useGLTF(path, true, true, extendLoader)
  const group = useRef()
  const object = useMemo(() => scene.clone(), [scene])
  useLayoutEffect(() => { const box = new THREE.Box3().setFromObject(object); const size = box.getSize(new THREE.Vector3()); const center = box.getCenter(new THREE.Vector3()); const factor = (maxHeight / Math.max(size.y, .001)) * scale; group.current.scale.setScalar(factor); group.current.position.set(-center.x * factor, -box.min.y * factor, -center.z * factor) }, [object, maxHeight, scale])
  return <group ref={group} position={position} rotation={rotation}><primitive object={object} /></group>
}

function PassageAssets() {
  const [stage, setStage] = useState(0)
  useEffect(() => { const timers = [setTimeout(() => setStage(1), 250), setTimeout(() => setStage(2), 900), setTimeout(() => setStage(3), 1700)]; return () => timers.forEach(clearTimeout) }, [])
  return <Suspense fallback={null}>
    <PassageAsset path={passageAssets.arch} position={[0, 0, -31]} maxHeight={5.4} scale={1.1} />
    {stage >= 1 && <PassageAsset path={passageAssets.beam} position={[0, 3.9, -13]} maxHeight={1.5} scale={3.4} />}
    {stage >= 1 && [-1, 1].map(side => <PassageAsset key={`col-${side}`} path={passageAssets.colonnade} position={[side * 4.9, 0, -12]} maxHeight={5.2} scale={.8} rotation={[0, side < 0 ? Math.PI : 0, 0]} />)}
    {stage >= 2 && [-1, 1].map(side => <PassageAsset key={`relief-${side}`} path={side < 0 ? passageAssets.reliefAlt : passageAssets.relief} position={[side * 5.55, 1.2, -17]} maxHeight={2.4} scale={.7} rotation={[0, side < 0 ? Math.PI / 2 : -Math.PI / 2, 0]} />)}
    {passageStage3Enabled && stage >= 3 && [-1, 1].map(side => <group key={`light-${side}`} position={[side * 5.35, 2.7, -16]}><PassageAsset path={passageAssets.sconce} position={[0, 0, 0]} maxHeight={.75} scale={.5} rotation={[0, side < 0 ? Math.PI / 2 : -Math.PI / 2, 0]} /><pointLight color="#d19a5d" intensity={.6} distance={3.5} /></group>)}
  </Suspense>
}

function WallPanel({ position, rotation = [0, 0, 0] }) {
  return <group position={position} rotation={rotation}>
    <mesh castShadow receiveShadow><boxGeometry args={[3.2, 4.6, .18]} /><meshStandardMaterial color={stone} roughness={.78} /></mesh>
    <mesh position={[0, 0, .12]}><boxGeometry args={[2.55, 3.85, .04]} /><meshStandardMaterial color="#151311" roughness={.9} /></mesh>
    <mesh position={[0, 2.15, .17]}><boxGeometry args={[2.7, .08, .06]} /><meshStandardMaterial color={bronze} roughness={.5} metalness={.35} /></mesh>
    <mesh position={[0, -2.15, .17]}><boxGeometry args={[2.7, .08, .06]} /><meshStandardMaterial color={bronze} roughness={.5} metalness={.35} /></mesh>
  </group>
}

function Niche({ position, flip = false, index }) {
  const artifact = index % 2 === 0
  return <group position={position} rotation={[0, flip ? Math.PI : 0, 0]}>
    <WallPanel position={[0, 0, 0]} />
    <mesh castShadow receiveShadow position={[0, -1.58, .32]}><boxGeometry args={[1.35, .18, .82]} /><meshStandardMaterial color="#211e1b" roughness={.7} metalness={.08} /></mesh>
    {artifact ? <mesh castShadow position={[0, -.72, .38]}><coneGeometry args={[.34, .58, 16, 2]} /><meshStandardMaterial color="#70513a" roughness={.38} metalness={.28} /></mesh> : <mesh castShadow position={[0, -.9, .38]}><icosahedronGeometry args={[.48, 1]} /><meshStandardMaterial color="#766450" roughness={.58} metalness={.12} /></mesh>}
    <spotLight position={[0, 1.6, 1.4]} target-position={[0, -.7, .2]} angle={.42} penumbra={.8} intensity={2.2} distance={5} color="#c18b52" />
  </group>
}

function CorridorArchitecture() {
  const sides = [-1, 1]
  const floorMap = useTexture('/textures/passage/Marble/marble_01_diff_4k.jpg')
  floorMap.colorSpace = THREE.SRGBColorSpace
  floorMap.wrapS = floorMap.wrapT = THREE.RepeatWrapping
  floorMap.repeat.set(3, 8)
  return <>
    <mesh receiveShadow rotation-x={-Math.PI / 2} position={[0, 0, -14]}><planeGeometry args={[14, 46]} /><meshPhysicalMaterial map={floorMap} color="#4a4036" roughness={.42} metalness={.18} clearcoat={.06} /></mesh>
    <mesh receiveShadow position={[0, 5.6, -14]}><boxGeometry args={[14, .2, 46]} /><meshStandardMaterial color="#11100f" roughness={.88} /></mesh>
    <mesh receiveShadow position={[-6.8, 2.8, -14]}><boxGeometry args={[.22, 5.6, 46]} /><meshStandardMaterial color="#211e1b" roughness={.82} /></mesh>
    <mesh receiveShadow position={[6.8, 2.8, -14]}><boxGeometry args={[.22, 5.6, 46]} /><meshStandardMaterial color="#211e1b" roughness={.82} /></mesh>
    {sides.flatMap(side => [0, 1, 2].map((row) => <Niche key={`${side}-${row}`} index={row} flip={side < 0} position={[side * 5.05, 2.8, -7 - row * 10]} />))}
    {[-4.7, 4.7].flatMap(x => [-4, -14, -24].map(z => <mesh key={`${x}-${z}`} castShadow receiveShadow position={[x, 2.8, z]}><cylinderGeometry args={[.25, .32, 5.6, 24]} /><meshStandardMaterial color="#3d3731" roughness={.78} /></mesh>))}
    <mesh receiveShadow position={[0, 2.8, -37]}><boxGeometry args={[14, 5.6, .24]} /><meshStandardMaterial color="#141210" roughness={.9} /></mesh>
    {[-2, -8, -14, -20, -26].map((z) => <mesh key={`light-${z}`} position={[0, 5.25, z]}><boxGeometry args={[2.4, .035, .12]} /><meshStandardMaterial color="#8d6742" emissive="#8d6742" emissiveIntensity={.32} roughness={.6} /></mesh>)}
    <mesh position={[0, 2.8, -28]}><boxGeometry args={[5.2, 4.4, .12]} /><meshStandardMaterial color="#1b1815" roughness={.86} /></mesh>
    <mesh position={[0, 2.8, -27.9]}><boxGeometry args={[3.6, 3.05, .05]} /><meshStandardMaterial color="#0d0c0b" roughness={.9} /></mesh>
    <mesh position={[0, 4.4, -27.82]}><boxGeometry args={[3.8, .08, .06]} /><meshStandardMaterial color={bronze} emissive={bronze} emissiveIntensity={.2} metalness={.35} roughness={.5} /></mesh><PassageAssets />
  </>
}

function CorridorCamera({ progress }) {
  const { camera } = useThree()
  const cameraControl = useSharedCameraControl('corridor')
  const target = useRef(new THREE.Vector3())
  useFrame(() => {
    if (!cameraControl.canWrite()) return
    const p = THREE.MathUtils.smoothstep(progress, 0, 1)
    target.current.set(0, 2.55, 4.8 - p * 24)
    camera.position.lerp(target.current, .045)
    camera.lookAt(0, 2.35, camera.position.z - 9)
  })
  return null
}

function CorridorScene({ progress }) {
  return <><MuseumProgressBridge environment="passage" /><color attach="background" args={['#080807']} /><fog attach="fog" args={['#080807', 13, 36]} />
    <ambientLight intensity={.34} /><hemisphereLight intensity={.26} color="#b99a72" groundColor="#090807" />
    <spotLight castShadow position={[0, 5, 1]} angle={.45} penumbra={.85} intensity={4.2} distance={15} color="#c18b52" />
    <spotLight castShadow position={[0, 5, -18]} angle={.4} penumbra={.9} intensity={3.4} distance={14} color="#a8794c" />
    <pointLight position={[0, 2, -34]} intensity={.65} distance={8} color="#9b7046" />
    <CorridorArchitecture /><ContactShadows position={[0, .03, -12]} opacity={.42} scale={12} blur={3.2} far={8} />
    <CorridorCamera progress={progress} />
  </>
}

export default function MuseumCorridor() {
  const section = useRef(null)
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '700px 0px' })
    if (section.current) observer.observe(section.current)
    const update = () => { if (!section.current) return; const rect = section.current.getBoundingClientRect(); setProgress(THREE.MathUtils.clamp((window.innerHeight - rect.top) / (rect.height + window.innerHeight), 0, 1)) }
    update(); window.addEventListener('scroll', update, { passive: true }); return () => { observer.disconnect(); window.removeEventListener('scroll', update) }
  }, [])
  return <section className="museum-corridor" ref={section} id="corridor" aria-label="Interactive 3D museum corridor"><div className="corridor-heading"><p className="eyebrow">02 — THE PASSAGE</p><h2>THE ARCHIVE<br /><em>BEYOND THE HALL.</em></h2><p>Walk slowly into the collection. The architecture remembers every visitor.</p></div><div className="corridor-canvas">{visible && <Canvas frameloop="demand" shadows dpr={1} performance={{ min: 0.5 }} gl={{ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: true }} camera={{ position: [0, 2.55, 4.8], fov: 38 }} onCreated={({ gl }) => { gl.setClearColor('#080807', 1); gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.15; gl.outputColorSpace = THREE.SRGBColorSpace }}><CorridorScene progress={progress} /></Canvas>}<span>LIVE ARCHITECTURAL STUDY / Nº 002</span></div></section>
}

