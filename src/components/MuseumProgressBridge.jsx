import { useEffect } from 'react'
import { useProgress } from '@react-three/drei'

export default function MuseumProgressBridge({ environment }) {
  const { active, progress, errors } = useProgress()
  useEffect(() => { window.dispatchEvent(new CustomEvent('museum:loading', { detail: { active, progress, error: errors.length > 0, environment } })) }, [active, progress, errors, environment])
  return null
}
