import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initScrollAnimations() {
  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.fromTo(el, { y: 42, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true }
      })
    })
    gsap.utils.toArray('[data-image-reveal]').forEach((el) => {
      gsap.fromTo(el, { clipPath: 'inset(12% 0 12% 0)' }, {
        clipPath: 'inset(0% 0 0% 0)', duration: 1.4, ease: 'power3.inOut',
        scrollTrigger: { trigger: el, start: 'top 82%', once: true }
      })
    })
    gsap.utils.toArray('[data-parallax]').forEach((el) => {
      gsap.to(el, { yPercent: (parseFloat(el.dataset.parallax) || 0.1) * -100, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
    })

    const gallery = document.querySelector('.gallery-track')
    const section = document.querySelector('.horizontal-gallery')
    if (gallery && section && window.innerWidth > 760) {
      const getDistance = () => Math.max(0, gallery.scrollWidth - window.innerWidth + 80)
      gsap.to(gallery, {
        x: () => -getDistance(), ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${getDistance()}`, scrub: 1, pin: true, invalidateOnRefresh: true }
      })
    }
  })
  return () => { mm.revert(); ScrollTrigger.getAll().forEach((trigger) => trigger.kill()) }
}
