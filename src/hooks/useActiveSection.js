import { useEffect, useState } from 'react'
import { ScrollTrigger } from '../lib/gsap'

/*
 * Devuelve el id de la sección que se está viendo, para marcarla en el menú.
 * Las escenas fijadas (pin) no sirven con IntersectionObserver: "Sobre mí" vive dentro
 * de la escena de Intro y está en pantalla todo el tramo. Por eso se calcula en qué punto
 * del scroll empieza cada sección y se toma la última que ya pasó.
 */

// "Sobre mí" empieza cuando se enciende la luz, no al inicio del tramo fijado de Intro
const START_AT = { 'sobre-mi': 0.5 }

// Devuelve la posición de scroll en la que la sección ya cuenta como activa
function sectionStart(id) {
  const trigger = ScrollTrigger.getById(id)
  if (trigger) {
    // Escena fijada: empieza cuando llega arriba (o en su punto de la timeline, para "Sobre mí")
    const timeline = trigger.animation
    const time = START_AT[id]
    if (timeline && time !== undefined) {
      return trigger.start + (trigger.end - trigger.start) * (time / timeline.duration())
    }
    return trigger.start
  }
  // Sección normal: cuenta cuando su borde superior pasa el 40 % de la pantalla
  const element = document.getElementById(id)
  return element ? element.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.4 : Infinity
}

export default function useActiveSection(ids, enabled = true) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    if (!enabled) return undefined
    let frame = 0

    const update = () => {
      frame = 0
      let current = ids[0]
      for (const id of ids) if (sectionStart(id) <= window.scrollY + 1) current = id
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    // Al montar, las escenas fijadas aún no existen: se recalcula en cuanto GSAP las mide (refresh)
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    ScrollTrigger.addEventListener('refresh', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      ScrollTrigger.removeEventListener('refresh', update)
    }
  }, [ids, enabled])

  return active
}
