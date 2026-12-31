import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'

export default function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.85 })
    window.__museumLenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    let frame
    const raf = (time) => { lenis.raf(time); frame = requestAnimationFrame(raf) }
    frame = requestAnimationFrame(raf)
    gsap.ticker.lagSmoothing(0)
    return () => { cancelAnimationFrame(frame); lenis.destroy(); delete window.__museumLenis }
  }, [])
}
