import { useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { cameraControlBus } from './cameraControlBus'

export default function useSharedCameraControl(id, owner = 'navigation') {
  const { camera } = useThree()
  useEffect(() => cameraControlBus.register(id, camera), [camera, id])
  useEffect(() => { cameraControlBus.acquire(id, owner); return () => { if (cameraControlBus.owner(id) === owner) cameraControlBus.release(id, owner) } }, [id, owner])
  useFrame(() => { cameraControlBus.update(id) })
  return { camera, canWrite: () => cameraControlBus.canWrite(id, owner) }
}
