import { useEffect } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import HeroSculpture from './HeroSculpture'

export default function Hero() {
  const reduce = useReducedMotion()
  useEffect(() => { document.body.classList.add('intro-ready'); return () => document.body.classList.remove('intro-ready') }, [])
  const reveal = reduce ? {} : { initial: { y: 70, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
  return <section className="hero" id="top">
    <HeroSculpture />
    <div className="hero-image" />
    <div className="hero-grain" />
    <div className="hero-topline"><span>INSTITUTION Nº 001 — EST. BEYOND TIME</span><span>AN ARCHIVE OF THE UNEXPLAINED</span></div>
    <div className="hero-content">
      <div className="hero-kicker"><span className="gold-line"/> <span>BEYOND THE KNOWN</span></div>
      <h1><motion.span {...reveal} transition={{ ...reveal.transition, delay: .25 }}>THE</motion.span><motion.span className="hero-word" {...reveal} transition={{ ...reveal.transition, delay: .42 }}>UNSEEN</motion.span><motion.span {...reveal} transition={{ ...reveal.transition, delay: .58 }}>MUSEUM<span className="period">.</span></motion.span></h1>
      <motion.p className="hero-description" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9, duration: .8 }}>Some things were never meant to be found.<br/>Some stories were never meant to be forgotten.</motion.p>
      <motion.a className="hero-cta" href="#collections" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15 }}><span>ENTER THE MUSEUM</span><span className="cta-icon"><ArrowUpRight size={17}/></span></motion.a>
    </div>
    <div className="hero-bottom"><span>01 / 03&nbsp;&nbsp; — &nbsp;&nbsp;THE BEGINNING</span><a href="#story"><span>SCROLL TO DISCOVER</span><ArrowDown size={14}/></a><span>51° 30' 26.4" N — SOMEWHERE ELSE</span></div>
    <div className="hero-orb" aria-hidden="true"/>
  </section>
}
