import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { cameraControlBus } from '../camera/cameraControlBus'

const environments = {
  entrance: { section: '.museum-entrance', title: 'THE ENTRANCE HALL' },
  corridor: { section: '.museum-corridor', title: 'THE PASSAGE' },
  forgotten: { section: '.museum-forgotten', title: 'THE FORGOTTEN' },
}

const shots = [
  { environment: 'entrance', detail: 'A first encounter with the museum’s sculptural threshold.', camera: [0, 2.8, 11.8], target: [0, 2.15, -5.2], duration: 6 },
  { environment: 'entrance', detail: 'Three forms emerge from the shadowed hall.', camera: [0, 2.45, 7.2], target: [0, 1.6, -5.5], duration: 6 },
  { environment: 'entrance', detail: 'The central sculpture beneath the bronze ring.', camera: [0, 2.2, 2.8], target: [0, 1.65, -6.3], duration: 5 },
  { environment: 'entrance', detail: 'A final symmetrical view before the passage.', camera: [0, 2.8, 6.2], target: [0, 2.15, -10], duration: 5 },
  { environment: 'corridor', detail: 'The architectural threshold opens into the forgotten path.', camera: [0, 2.55, 4.8], target: [0, 2.35, -4], duration: 6 },
  { environment: 'corridor', detail: 'A measured journey along the corridor’s central axis.', camera: [0, 2.55, -3], target: [0, 2.35, -12], duration: 7 },
  { environment: 'corridor', detail: 'Stone, shadow and distance converge at the far end.', camera: [0, 2.55, -10], target: [0, 2.35, -24], duration: 7 },
  { environment: 'forgotten', detail: 'Fragments remain where time has left them.', camera: [0, 3, 9.5], target: [0, 2.15, -7], duration: 6 },
  { environment: 'forgotten', detail: 'A clay tablet, held at the edge of memory.', camera: [-4, 2.65, 0.3], target: [-4, 2.1, -4], duration: 5 },
  { environment: 'forgotten', detail: 'A vessel shaped by hand and inherited ritual.', camera: [-2, 2.55, -4.8], target: [-2, 1.95, -8], duration: 5 },
  { environment: 'forgotten', detail: 'A bronze face emerging from the dark gallery.', camera: [4, 2.55, 0.2], target: [4, 1.95, -4], duration: 5 },
  { environment: 'forgotten', detail: 'The instrument turns the room toward the stars.', camera: [0, 2.55, -7.8], target: [0, 1.95, -12], duration: 5 },
  { environment: 'forgotten', detail: 'The complete gallery, quiet and watchful.', camera: [0, 3, 9.5], target: [0, 2.15, -7], duration: 6 },
]

const cameraIds = ['entrance', 'corridor', 'forgotten']

function moveToEnvironment(environment) {
  const element = document.querySelector(environments[environment].section)
  if (element) {
    if (window.__museumLenis) window.__museumLenis.scrollTo(element, { offset: -24, duration: 1.5 })
    else element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export default function MuseumCinematicMode() {
  const [active, setActive] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [index, setIndex] = useState(0)
  const timer = useRef(null)
  const shot = shots[index]

  const commandShot = (nextIndex) => {
    const next = shots[nextIndex]
    if (next.environment !== shots[index]?.environment) moveToEnvironment(next.environment)
    cameraControlBus.command(next.environment, new THREE.Vector3(...next.camera), new THREE.Vector3(...next.target), 1.5)
    setIndex(nextIndex)
  }

  const enter = () => {
    cameraIds.forEach((id) => { cameraControlBus.save(id); cameraControlBus.acquire(id, 'cinematic') })
    setActive(true)
    setPlaying(true)
    document.body.classList.add('cinematic-active')
    commandShot(0)
  }

  const exit = () => {
    clearTimeout(timer.current)
    cameraIds.forEach((id) => { cameraControlBus.restore(id); cameraControlBus.release(id, 'cinematic') })
    setActive(false)
    setPlaying(false)
    document.body.classList.remove('cinematic-active')
  }

  useEffect(() => {
    if (!active || !playing) return undefined
    timer.current = setTimeout(() => {
      if (index < shots.length - 1) commandShot(index + 1)
      else setPlaying(false)
    }, shot.duration * 1000)
    return () => clearTimeout(timer.current)
  }, [active, playing, index, shot.duration])

  useEffect(() => () => {
    clearTimeout(timer.current)
    cameraIds.forEach((id) => { cameraControlBus.restore(id); cameraControlBus.release(id, 'cinematic') })
    document.body.classList.remove('cinematic-active')
  }, [])

  const pauseOrResume = () => {
    cameraIds.forEach((id) => playing ? cameraControlBus.pause(id) : cameraControlBus.resume(id))
    setPlaying((value) => !value)
  }

  return <>
    {!active && <button className="cinematic-trigger" onClick={enter}>◉ <span>CINEMATIC MODE</span></button>}
    {active && <div className="cinematic-overlay">
      <div className="cinematic-overlay__title"><p className="eyebrow">THE UNSEEN MUSEUM / FILM STUDY</p><h2>{environments[shot.environment].title}</h2><p>{shot.detail}</p></div>
      <div className="cinematic-controls">
        <button onClick={pauseOrResume}>{playing ? 'PAUSE' : 'RESUME'}</button>
        <button onClick={() => commandShot(Math.max(0, index - 1))}>PREVIOUS</button>
        <button onClick={() => commandShot(Math.min(shots.length - 1, index + 1))}>NEXT</button>
        <button onClick={() => { setPlaying(true); commandShot(0) }}>RESTART</button>
        <button onClick={exit}>EXIT</button>
        <div className="cinematic-progress"><span style={{ width: `${((index + 1) / shots.length) * 100}%` }} /></div>
      </div>
    </div>}
  </>
}
