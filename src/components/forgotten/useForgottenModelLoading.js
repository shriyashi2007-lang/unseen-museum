import { useCallback, useEffect, useRef, useState } from 'react'

const order = ['tablet', 'vessel', 'mask', 'manuscript', 'astrolabe']

export default function useForgottenModelLoading() {
  const [stage, setStage] = useState(0)
  const advanced = useRef(new Set())

  useEffect(() => { setStage(1) }, [])

  const onComplete = useCallback((type) => {
    const index = order.indexOf(type)
    if (index < 0 || advanced.current.has(type)) return
    advanced.current.add(type)
    setStage((current) => Math.max(current, index + 2))
  }, [])

  return { enabled: (type) => stage > order.indexOf(type), onComplete }
}
