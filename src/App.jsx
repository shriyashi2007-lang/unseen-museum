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
import FloatingMuseumNav from './components/FloatingMuseumNav'
import MuseumAudioGuide from './components/MuseumAudioGuide'
import MuseumOpening from './components/MuseumOpening'
import MuseumLoadingOverlay from './components/MuseumLoadingOverlay'
import MuseumFloorMap from './components/MuseumFloorMap'
import VisitorCollection from './components/VisitorCollection'
import MuseumAchievements from './components/MuseumAchievements'
import MuseumSearch from './components/MuseumSearch'
import ArtifactComparison from './components/ArtifactComparison'
import MuseumPhotography from './components/MuseumPhotography'
import MuseumAmbientAudio from './components/MuseumAmbientAudio'
import MuseumTimeline from './components/MuseumTimeline'
import MuseumCinematicMode from './components/MuseumCinematicMode'

export default function App() {
  useLenis()
  useEffect(() => {
    const cleanup = initScrollAnimations()
    return cleanup
  }, [])
  return <>
    <MuseumOpening />
    <MuseumLoadingOverlay />
    <MuseumFloorMap />
    <VisitorCollection />
    <MuseumAchievements />
    <MuseumSearch />
    <ArtifactComparison />
    <MuseumPhotography />
    <MuseumAmbientAudio />
    <MuseumTimeline />
    <MuseumCinematicMode />
    <CustomCursor />
    <Navbar />
    <FloatingMuseumNav />
    <MuseumAudioGuide />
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
