import { useCallback, useEffect, useRef, useState } from 'react'

const order = ['facet', 'sphere', 'sphereRight']
const initialState = { facet: false, sphere: false, sphereRight: false }
const automaticLoadingEnabled = true

export default function useEntranceSculptureLoading() {
  const [stage, setStage] = useState(0)
  const advanced = useRef(new Set())

  useEffect(() => {
    if (!automaticLoadingEnabled) return undefined
    setStage(1)
  }, [])

  const advance = useCallback((type) => {
    const index = order.indexOf(type)
    if (index < 0 || advanced.current.has(type)) return
    advanced.current.add(type)
    setStage((current) => Math.max(current, index + 2))
  }, [])

  return {
    loaded: {
      ...initialState,
      facet: automaticLoadingEnabled && stage >= 1,
      sphere: automaticLoadingEnabled && stage >= 2,
      sphereRight: automaticLoadingEnabled && stage >= 3,
    },
    onLoadComplete: advance,
  }
}
