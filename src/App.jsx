import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Collections from './components/Collections'
import HorizontalGallery from './components/HorizontalGallery'
import QuoteSection from './components/QuoteSection'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import MuseumEntrance from './components/MuseumEntrance'
import MuseumCorridor from './components/MuseumCorridor'
import MuseumForgotten from './components/MuseumForgotten'
import useLenis from './hooks/useLenis'
import { initScrollAnimations } from './animations/scrollAnimations'

export default function App() {
  useLenis()
  useEffect(() => {
    const cleanup = initScrollAnimations()
    return cleanup
  }, [])
  return <>
    <CustomCursor />
    <Navbar />
    <main>
      <Hero />
      <MuseumEntrance />
      <MuseumCorridor />
      <MuseumForgotten />
      <Intro />
      <Collections />
      <HorizontalGallery />
      <QuoteSection />
    </main>
    <Footer />
  </>
}
