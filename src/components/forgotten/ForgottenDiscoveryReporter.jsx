import { useEffect, useRef } from 'react'

const ids = { tablet: 'forgotten-clay-tablet', vessel: 'forgotten-ceramic-vessel', mask: 'forgotten-bronze-mask', manuscript: 'forgotten-manuscript', astrolabe: 'forgotten-astrolabe' }
export default function ForgottenDiscoveryReporter({ selected }) {
  const previous = useRef(null)
  useEffect(() => { if (!selected || selected === previous.current || !ids[selected]) return; previous.current = selected; window.dispatchEvent(new CustomEvent('museum:artifact-select', { detail: { id: ids[selected] } })) }, [selected])
  return null
}
