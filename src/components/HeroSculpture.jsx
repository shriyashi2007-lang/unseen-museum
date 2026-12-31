import { Component, Suspense, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

const MODEL_PATH = '/models/female_sculpture.glb'

class HeroModelBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function FallbackSculpture() {
  return <mesh position={[2.4, 0.1, 0]}><sphereGeometry args={[1.2, 32, 20]} /><meshStandardMaterial color="#756451" roughness={0.78} /></mesh>
}

function MuseumDust() {
  const positions = useMemo(() => {
    const values = new Float32Array(90)
    for (let i = 0; i < values.length; i += 3) {
      values[i] = (Math.random() - 0.5) * 8
      values[i + 1] = (Math.random() - 0.5) * 5
      values[i + 2] = (Math.random() - 0.5) * 2
    }
    return values
  }, [])

  return <points position={[1.2, 0, 0]}>
    <bufferGeometry>
      <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
    </bufferGeometry>
    <pointsMaterial color="#c8a46d" size={0.018} transparent opacity={0.38} depthWrite={false} />
  </points>
}

function SculptureModel() {
  const group = useRef()
  const pointer = useRef({ x: 0, y: 0 })
  const pointerTarget = useRef({ x: 0, y: 0 })
  const { scene } = useGLTF(MODEL_PATH)
  const model = useMemo(() => scene.clone(), [scene])

  useEffect(() => {
    const handlePointerMove = (event) => {
      pointerTarget.current.x = (event.clientX / window.innerWidth - 0.5) * 2
      pointerTarget.current.y = (event.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  useLayoutEffect(() => {
    const bounds = new THREE.Box3().setFromObject(model)
    const size = bounds.getSize(new THREE.Vector3())
    const center = bounds.getCenter(new THREE.Vector3())
    model.position.sub(center)
    model.scale.setScalar(3.8 / Math.max(size.y, 0.001))
  }, [model])

  useFrame((state) => {
    if (!group.current) return
    pointer.current.x += (pointerTarget.current.x - pointer.current.x) * 0.035
    pointer.current.y += (pointerTarget.current.y - pointer.current.y) * 0.035
    group.current.rotation.y = -0.28 + Math.sin(state.clock.elapsedTime * 0.08) * 0.04 + pointer.current.x * 0.025
    group.current.rotation.x = pointer.current.y * -0.012
    group.current.position.y = -0.8 + Math.sin(state.clock.elapsedTime * 0.12) * 0.025
    group.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.16) * 0.01)
  })

  return <group ref={group} position={[1.75, -0.8, 0]}><primitive object={model} /></group>
}

export default function HeroSculpture() {
  return <div className="hero-sculpture" aria-hidden="true">
    <Canvas dpr={[1, 1.5]} style={{ position: 'absolute', inset: 0 }} camera={{ position: [0.8, 0.2, 6.5], fov: 34 }} gl={{ antialias: true, alpha: true }}>
        <color attach="background" args={["#090807"]} />
        <fog attach="fog" args={["#090807", 5, 11]} />
        <ambientLight intensity={0.48} color="#b99a72" />
        <spotLight position={[2, 5, 4]} intensity={8} angle={0.42} penumbra={0.9} color="#f0d1a1" castShadow />
        <spotLight position={[-4, 1, 2]} intensity={2.8} angle={0.55} penumbra={1} color="#816548" />
        <pointLight position={[3, -1, 1]} intensity={0.9} color="#8d633b" />
        <MuseumDust />
      <Suspense fallback={<FallbackSculpture />}><HeroModelBoundary fallback={<FallbackSculpture />}><SculptureModel /></HeroModelBoundary></Suspense>
    </Canvas>
  </div>
}
