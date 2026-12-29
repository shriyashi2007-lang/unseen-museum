import { motion, useReducedMotion } from 'motion/react'
export default function QuoteSection() {
  const reduce = useReducedMotion()
  return <section className="quote-section"><img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2000&q=85" alt="Mountain silhouette beneath a star-filled night sky" loading="lazy"/><div className="quote-overlay"/><div className="quote-content"><p className="eyebrow">A THOUGHT TO TAKE WITH YOU</p><motion.h2 initial={reduce ? false : { opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .4 }} transition={{ duration: 1.1 }}>“THE GREATEST<br/>DISCOVERIES BEGIN<br/>WHERE <em>CERTAINTY</em><br/>ENDS.”</motion.h2><span className="quote-line"/></div><span className="quote-side-label">ON THE NATURE OF DISCOVERY — Nº 004</span></section>
}
