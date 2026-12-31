import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import EntranceExhibit from './EntranceExhibit'
import useEntranceSculptureLoading from './useEntranceSculptureLoading'
import MuseumProgressBridge from '../MuseumProgressBridge'
import useSharedCameraControl from '../../camera/useSharedCameraControl'

function Column({ position }) { return <group position={position}><mesh castShadow receiveShadow position={[0, 2.65, 0]}><cylinderGeometry args={[0.24, 0.3, 5.3, 24]} /><meshStandardMaterial color="#514a43" roughness={0.8} metalness={0.04} /></mesh><mesh castShadow receiveShadow position={[0, 5.34, 0]}><boxGeometry args={[0.62, 0.12, 0.62]} /><meshStandardMaterial color="#6b5c4b" roughness={0.72} /></mesh><mesh receiveShadow position={[0, 0.08, 0]}><boxGeometry args={[0.72, 0.14, 0.72]} /><meshStandardMaterial color="#393431" roughness={0.86} /></mesh><pointLight position={[0, 2.8, 1]} color="#9c774c" intensity={0.3} distance={3.2} /></group> }
function Pedestal({ position, children }) { return <group position={position}><mesh castShadow receiveShadow position={[0, 0.58, 0]}><boxGeometry args={[1.45, 1.16, 1.45]} /><meshPhysicalMaterial color="#302d2a" roughness={0.76} metalness={0.08} clearcoat={0.08} clearcoatRoughness={0.72} /></mesh><mesh receiveShadow position={[0, 1.18, 0]}><boxGeometry args={[1.58, 0.08, 1.58]} /><meshPhysicalMaterial color="#4a3e32" roughness={0.56} metalness={0.18} clearcoat={0.12} clearcoatRoughness={0.6} /></mesh>{children}</group> }
function GoldenRing() { const ref = useRef(); useFrame((state) => { if (ref.current) { ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.12) * 0.01; ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.45) * 0.006) } }); return <group ref={ref} position={[0, 2.62, -9.45]}><mesh><torusGeometry args={[0.72, 0.045, 12, 80]} /><meshPhysicalMaterial color="#d09a5b" metalness={0.25} roughness={0.24} emissive="#c4773b" emissiveIntensity={1.15} clearcoat={0.35} clearcoatRoughness={0.3} /></mesh><pointLight color="#d18a47" intensity={1.5} distance={4.2} /></group> }
function MuseumArchitecture() { return <><mesh receiveShadow rotation-x={-Math.PI / 2} position={[0, 0, -2]}><planeGeometry args={[18, 25]} /><meshPhysicalMaterial color="#201e1b" roughness={0.32} metalness={0.24} clearcoat={0.08} clearcoatRoughness={0.78} /></mesh><mesh receiveShadow position={[0, 6, -2]}><boxGeometry args={[18, 0.22, 25]} /><meshStandardMaterial color="#121110" roughness={0.9} /></mesh><mesh receiveShadow position={[-8.8, 3, -2]}><boxGeometry args={[0.25, 6, 25]} /><meshStandardMaterial color="#211e1b" roughness={0.78} /></mesh><mesh receiveShadow position={[8.8, 3, -2]}><boxGeometry args={[0.25, 6, 25]} /><meshStandardMaterial color="#211e1b" roughness={0.78} /></mesh><mesh receiveShadow position={[0, 3, -11.8]}><boxGeometry args={[18, 6, 0.25]} /><meshStandardMaterial color="#121110" roughness={0.88} /></mesh>{[[-5.4, 0, -1.6], [-5.4, 0, -7.1], [5.4, 0, -1.6], [5.4, 0, -7.1]].map((position, index) => <Column position={position} key={index} />)}</> }
function getEntranceCameraFocus(selected, transitionProgress) {
  const travel = selected ? 0 : THREE.MathUtils.smoothstep(transitionProgress, 0.35, 1)
  return selected
    ? new THREE.Vector3(selected === 'facet' ? -2.8 : selected === 'sphere' ? 0 : 2.8, 2.05, selected === 'facet' ? -3.7 : -6.1)
    : new THREE.Vector3(0, 2.8, THREE.MathUtils.lerp(11.8, 6.2, travel))
}

function CameraRig({ selected, transitionProgress = 0 }) {
  const { camera, pointer } = useThree()
  const cameraControl = useSharedCameraControl('entrance')
  useFrame(() => {
    if (!cameraControl.canWrite()) return
    const travel = selected ? 0 : THREE.MathUtils.smoothstep(transitionProgress, 0.35, 1)
    const focus = getEntranceCameraFocus(selected, transitionProgress)
    const pointerAmount = selected ? 0 : 0.1
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, focus.x + pointer.x * pointerAmount, 0.025)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, focus.y + pointer.y * pointerAmount, 0.025)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, focus.z, 0.025)
    const target = selected ? new THREE.Vector3(focus.x, 1.65, focus.z - 1) : new THREE.Vector3(0, 2.15, THREE.MathUtils.lerp(-5.2, -10, travel))
    camera.lookAt(target)
  })
  return <MuseumProgressBridge environment="entrance" />
}

export default function EntranceScene({ selected, onSelect, transitionProgress = 0 }) { const loading = useEntranceSculptureLoading(); const controlsRef = useRef(); useEffect(() => { if (controlsRef.current) controlsRef.current.enabled = !selected }, [selected]); return <><color attach="background" args={['#070706']} /><fog attach="fog" args={['#070706', 12, 23]} /><ambientLight intensity={0.48} /><hemisphereLight intensity={0.38} color="#c3a477" groundColor="#0b0908" /><spotLight position={[-3.5, 6, 4]} angle={0.38} penumbra={0.92} intensity={7.4} color="#d0a56d" /><spotLight position={[3.5, 6, 2]} angle={0.38} penumbra={0.92} intensity={6.6} color="#b88852" /><pointLight position={[0, 1.8, 1.5]} intensity={1.15} distance={6} color="#9a7145" /><pointLight position={[-5.4, 3, -2]} intensity={0.4} distance={4} color="#a17a50" /><pointLight position={[5.4, 3, -2]} intensity={0.4} distance={4} color="#a17a50" /><MuseumArchitecture /><GoldenRing /><Pedestal position={[-2.8, 0, -3.8]}><EntranceExhibit type="facet" selected={selected === 'facet'} onSelect={onSelect} loaded={loading.loaded.facet} onLoadComplete={loading.onLoadComplete} /></Pedestal><Pedestal position={[0, 0, -5.3]}><EntranceExhibit type="sphere" selected={selected === 'sphere'} onSelect={onSelect} loaded={loading.loaded.sphere} onLoadComplete={loading.onLoadComplete} /></Pedestal><Pedestal position={[2.8, 0, -3.8]}><EntranceExhibit type="sphereRight" selected={selected === 'sphereRight'} onSelect={onSelect} loaded={loading.loaded.sphereRight} onLoadComplete={loading.onLoadComplete} /></Pedestal><CameraRig selected={selected} transitionProgress={transitionProgress} /><OrbitControls ref={controlsRef} enablePan={false} enableZoom={false} minPolarAngle={1.18} maxPolarAngle={1.48} rotateSpeed={0.12} /></> }
