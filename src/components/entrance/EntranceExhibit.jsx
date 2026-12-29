import { Component, Suspense, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

const sculptureModels = { facet: '/models/forgotten/spirit_of_life_sculpture.glb', sphere: '/models/forgotten/mercury_about_to_kill_argos_by_b._thorvaldsen.glb', sphereRight: '/models/forgotten/zeus.glb' }

function SculptureModel({ type, onLoadComplete }) { const { scene } = useGLTF(sculptureModels[type]); const group = useRef(); const object = useMemo(() => scene.clone(), [scene]); useLayoutEffect(() => { const box = new THREE.Box3().setFromObject(object); const size = box.getSize(new THREE.Vector3()); const center = box.getCenter(new THREE.Vector3()); const factor = 1.55 / Math.max(size.y, 0.001); group.current.scale.setScalar(factor); group.current.position.set(-center.x * factor, -box.min.y * factor, -center.z * factor) }, [object]); useEffect(() => { onLoadComplete(type) }, [onLoadComplete, type]); return <group ref={group}><primitive object={object} /></group> }

class SculptureErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() { return { failed: true } }

  componentDidCatch(error) { console.error(`[Entrance Hall] Failed to load ${this.props.type}`, error); this.props.onLoadComplete(this.props.type) }

  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

export default function EntranceExhibit({ type, selected, onSelect, loaded, onLoadComplete }) { const ref = useRef(); const hovered = useRef(false); const isFacet = type === 'facet'; useFrame(() => { if (!ref.current) return; ref.current.rotation.y += 0.0015; const scale = hovered.current || selected ? 1.06 : 1; ref.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.08) }); const material = <meshStandardMaterial color="#705c4a" roughness={0.5} metalness={0.35} emissive="#9d7540" emissiveIntensity={selected || hovered.current ? 0.22 : 0.05} />; const fallback = <mesh castShadow>{isFacet ? <coneGeometry args={[0.5, 0.9, 7, 2]} /> : <sphereGeometry args={[0.47, 32, 20]} />} {material}</mesh>; return <group ref={ref} position={[0, isFacet ? 1.98 : 1.75, 0]} onClick={(event) => { event.stopPropagation(); onSelect(type) }} onPointerOver={(event) => { event.stopPropagation(); hovered.current = true; document.body.style.cursor = 'pointer' }} onPointerOut={() => { hovered.current = false; document.body.style.cursor = '' }}><Suspense fallback={fallback}>{(loaded || selected) && <SculptureErrorBoundary type={type} fallback={fallback} onLoadComplete={onLoadComplete}><SculptureModel type={type} onLoadComplete={onLoadComplete} /></SculptureErrorBoundary>}</Suspense>{!loaded && !selected && fallback}<pointLight color="#d8a85d" intensity={selected ? 1.2 : hovered.current ? 0.75 : 0.22} distance={2.8} /></group> }
