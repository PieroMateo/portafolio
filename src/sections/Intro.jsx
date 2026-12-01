import { useRef } from 'react'
import { gsap, useGSAP, MEDIA } from '../lib/gsap'
import { countUpOnEnter, countUpVars } from '../lib/animations'
import Hero from './Hero'
import About from './About'
import Timeline from './Timeline'
import InkTransition, { INK_BLOBS } from '../components/ui/InkTransition'
import { profile } from '../data/profile'

/*
 * Escenas 1 y 2 del recorrido: Intro → Sobre mí.
 * En desktop ambas comparten un escenario fijado (pin) para que la foto pase
 * de una a otra; el scroll avanza la timeline (scrub).
 */
export default function Intro() {
  const scope = useRef(null)
  const stage = useRef(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(scope)
      const mm = gsap.matchMedia()

      // Entrada al cargar la página
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ defaults: { ease: 'power4.out' } })
          .from(q('[data-anim="name-line"]'), { yPercent: 105, duration: 1.2, stagger: 0.12 })
          // La foto aparece desde el desenfoque, como si se enfocara
          .from(q('[data-anim="portrait"]'), { autoAlpha: 0, scale: 1.04, filter: 'blur(16px)', duration: 1.6, clearProps: 'filter' }, 0.15)
          .from(q('[data-anim="hero-ui"]'), { y: 16, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0.9)
      })

      mm.add(MEDIA.cinematic, () => {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            id: 'sobre-mi',
            // Se calcula primero: las escenas fijadas que vienen debajo (Trayectoria, Stack, Proyectos) dependen de su altura
            refreshPriority: 1,
            trigger: stage.current,
            start: 'top top',
            // Incluye el tramo final de la transición de tinta
            end: '+=360%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        tl.to(q('[data-anim="hero-fade"]'), { autoAlpha: 0, y: -20, duration: 0.3 }, 0)
          .to(q('[data-anim="name"]'), { scale: 1.35, autoAlpha: 0, duration: 0.8, ease: 'power1.in' }, 0)
          // "Se enciende la luz": el fondo claro aparece sobre el oscuro.
          // A la vez la foto pasa de color a blanco y negro y se corre un poco a la izquierda para dejar sitio al texto.
          .to(q('[data-anim="light"]'), { opacity: 1, duration: 0.6 }, 0.1)
          .to(q('[data-anim="photo-bw"]'), { opacity: 1, duration: 0.6 }, 0.1)
          .to(q('[data-anim="portrait"]'), { xPercent: -20, y: -12, duration: 0.9, ease: 'power2.inOut' }, 0.15)
          .fromTo(q('[data-anim="about-content"]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.75)
          .from(q('[data-anim="about-item"]'), { x: 80, autoAlpha: 0, duration: 0.5, stagger: 0.12, ease: 'power2.out' }, 0.75)
          .fromTo(q('[data-anim="word"]'), { opacity: 0.12 }, { opacity: 1, duration: 0.1, stagger: 0.035 }, 1.1)
          .from(q('#sobre-mi [data-count]'), countUpVars({ duration: 0.6 }), 1.3)
          .addLabel('navTarget')
          .to({}, { duration: 0.4 }) // pausa para leer "Sobre mí" antes de la transición
          .addLabel('ink')

        // Transición de tinta hacia Trayectoria: las manchas crecen desde los bordes hasta cubrir la pantalla,
        // y el ruido se calma al final para que el negro quede liso. Así la escena oscura sigue sin corte.
        // Solo la tinta de esta escena: Trayectoria (dentro del mismo bloque) tiene la suya
        const ink = gsap.utils.selector(stage)
        INK_BLOBS.forEach((blob, i) => {
          const delay = `ink+=${blob.delay}`
          tl.fromTo(ink(`[data-ink="smoke"][data-index="${i}"]`), { attr: { r: 0 } }, { attr: { r: blob.r * 1.15 }, duration: 1.1, ease: 'power2.in' }, delay)
            .fromTo(ink(`[data-ink="blob"][data-index="${i}"]`), { attr: { r: 0 } }, { attr: { r: blob.r }, duration: 1.1, ease: 'power2.in' }, `${delay}+=0.08`)
        })
        tl.fromTo(ink('[data-ink="displace"]'), { attr: { scale: 180 } }, { attr: { scale: 70 }, duration: 1.6 }, 'ink')
          .fromTo(ink('[data-ink="noise"]'), { attr: { baseFrequency: '0.009 0.014' } }, { attr: { baseFrequency: '0.006 0.01' }, duration: 1.6 }, 'ink')
          .fromTo(ink('[data-ink="solid"]'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 'ink+=1.35')
          .to({}, { duration: 0.15 }) // un instante en negro antes de soltar el pin

        // El contador de la línea de tiempo queda fuera de la escena fijada
        countUpOnEnter(q('[data-count]').filter((element) => !element.closest('#sobre-mi')))
      })

      mm.add(MEDIA.mobile, () => {
        countUpOnEnter(q('[data-count]'))
      })
    },
    // Si cambia el texto de "Sobre mí", la animación se rearma: así cada palabra nueva también se revela con el scroll
    { scope, dependencies: [profile.aboutText], revertOnUpdate: true },
  )

  return (
    <div ref={scope}>
      {/* z-10: mientras está fijada queda por encima de Trayectoria, que empieza justo debajo */}
      <div ref={stage} className="relative overflow-hidden cinematic:z-10 cinematic:h-svh">
        <div
          data-anim="light"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-paper opacity-0 cinematic:block"
        />
        <Hero />
        <About />
        {/* Encima de todo lo de la escena (About es z-30), pero debajo del navbar (z-40) */}
        <InkTransition className="z-[35] hidden cinematic:block" />
      </div>
      <Timeline />
    </div>
  )
}
