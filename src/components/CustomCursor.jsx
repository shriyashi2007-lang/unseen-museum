import { useEffect } from 'react'
export default function CustomCursor() {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return
    const cursor = document.querySelector('.custom-cursor')
    if (!cursor) return
    const move = (e) => { cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)` }
    const enter = (e) => { if (e.target.closest('a,button,.collection-card,.gallery-panel')) cursor.classList.add('cursor--active') }
    const leave = (e) => { if (e.target.closest('a,button,.collection-card,.gallery-panel')) cursor.classList.remove('cursor--active') }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerover', enter)
    document.addEventListener('pointerout', leave)
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerover', enter); document.removeEventListener('pointerout', leave) }
  }, [])
  return <div className="custom-cursor" aria-hidden="true"><span>VIEW</span></div>
}
