import { useEffect, useState } from 'react'
import { Menu, X, Search } from 'lucide-react'

const links = [ ['Explore', '#collections'], ['Collections', '#collections'], ['Our Story', '#story'] ]
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const close = () => setOpen(false)
  return <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
    <a className="brand" href="#top" onClick={close}><span className="brand-mark">U</span><span>THE UNSEEN<br/>MUSEUM</span></a>
    <nav className={`nav-links ${open ? 'nav-links--open' : ''}`}>
      {links.map(([label, href]) => <a key={label} href={href} onClick={close}>{label}</a>)}
      <a className="mobile-enter" href="#collections" onClick={close}>Enter museum <span>↗</span></a>
    </nav>
    <div className="nav-actions"><button className="icon-button" aria-label="Search" onClick={() => document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })}><Search size={17}/></button><a className="nav-enter" href="#collections">Enter museum <span>↗</span></a></div>
    <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </header>
}
