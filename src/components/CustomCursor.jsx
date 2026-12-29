import { useEffect } from 'react'
export default function CustomCursor() {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return
    const cursor = document.querySelector('.custom-cursor')
    if (!cursor) return
    const move = (e) => {
      const viewport = e.target.closest?.('.museum-canvas, .corridor-canvas')
      if (!viewport) { cursor.style.opacity = '0'; return }
      const bounds = viewport.getBoundingClientRect()
      const inside = e.clientX >= bounds.left && e.clientX <= bounds.right && e.clientY >= bounds.top && e.clientY <= bounds.bottom
      cursor.style.opacity = inside ? '1' : '0'
      if (inside) cursor.style.transform = `translate3d(${Math.min(bounds.right - 6, Math.max(bounds.left + 6, e.clientX))}px, ${Math.min(bounds.bottom - 6, Math.max(bounds.top + 6, e.clientY))}px, 0)`
    }
    const enter = (e) => { if (e.target.closest('a,button,.collection-card,.gallery-panel')) cursor.classList.add('cursor--active') }
    const leave = (e) => { if (e.target.closest('a,button,.collection-card,.gallery-panel')) cursor.classList.remove('cursor--active') }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerover', enter)
    document.addEventListener('pointerout', leave)
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerover', enter); document.removeEventListener('pointerout', leave) }
  }, [])
  return <div className="custom-cursor" aria-hidden="true"><span>VIEW</span></div>
}
