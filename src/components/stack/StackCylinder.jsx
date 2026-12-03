import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { stack } from '../../data/stack'
import { gsap, ScrollTrigger, useGSAP, sceneSnap } from '../../lib/gsap'
import Chip from '../ui/Chip'
import TechArt from './TechArt'

/*
 * Stack en escritorio: las tarjetas se curvan alrededor del visitante, como si estuviera dentro
 * de un cilindro (la del centro queda más lejos y las de los lados se acercan y giran hacia él).
 * La sección se fija y el scroll hace girar el cilindro por fases: cada tecnología llega al centro,
 * se enciende bajo el cono de luz y su detalle aparece debajo. Al soltar el scroll siempre se
 * detiene con una tecnología en el centro.
 *
 * Iluminación: cono cenital y halo sobre el centro, brillo especular en cada tarjeta que se
 * desplaza según su ángulo, suelo iluminado y viñeteado en los bordes. Todo con degradados y
 * transformaciones: sin desenfoques, reflejos ni mezclas de color, que en equipos modestos trababan la escena.
 */
const STEP = 21 // grados entre tarjetas
const COUNT = stack.length
const pad = (n) => String(n).padStart(2, '0')
const paper = (amount) => `color-mix(in srgb, var(--color-paper) ${amount}%, transparent)`

export default function StackCylinder() {
  const section = useRef(null)
  const ring = useRef(null)
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray('[data-card]', section.current)
      const sheens = cards.map((card) => card.querySelector('[data-sheen]'))
      // pos: qué tecnología está en el centro (fraccionario mientras gira)
      // spread: al entrar, las tarjetas llegan abiertas desde los lados y se cierran en la curva
      const state = { pos: 0, spread: 2.4 }
      let radius = 0
      let last = -1

      const measure = () => {
        radius = Math.max(760, window.innerWidth * 0.62)
        // Acerca el cilindro: la tarjeta del centro queda poco por detrás del plano de la pantalla
        ring.current.style.transform = `translateZ(${radius - window.innerWidth * 0.05}px)`
      }

      const render = () => {
        const current = gsap.utils.clamp(0, COUNT - 1, Math.round(state.pos))
        cards.forEach((card, i) => {
          // Las siguientes quedan a la derecha y van llegando al centro
          const angle = (state.pos - i) * STEP * state.spread
          card.style.transform = `rotateY(${angle}deg) translateZ(${-radius}px)`
          sheens[i].style.transform = `translateX(${(angle * 0.3).toFixed(2)}%)`
          // Las que quedan detrás del visitante se desvanecen
          card.style.opacity = String(gsap.utils.clamp(0, 1, (82 - Math.abs(angle)) / 20))
          // Solo se escribe si cambia: reescribir el atributo en cada cuadro obligaba a recalcular estilos
          const isActive = String(i === current)
          if (card.dataset.active !== isActive) card.dataset.active = isActive
        })
        if (current !== last) {
          last = current
          setActive(current)
        }
      }

      measure()
      render()
      ScrollTrigger.addEventListener('refreshInit', measure)

      // Entrada: mientras la sección sube, la curva se cierra
      gsap.to(state, {
        spread: 1,
        ease: 'power2.out',
        onUpdate: render,
        scrollTrigger: {
          trigger: section.current,
          start: 'top bottom',
          end: 'top top',
          scrub: 1,
        },
      })

      // Giro por fases mientras la sección está fijada
      gsap.to(state, {
        pos: COUNT - 1,
        ease: 'none',
        onUpdate: render,
        scrollTrigger: {
          id: 'stack',
          trigger: section.current,
          start: 'top top',
          end: () => `+=${(COUNT - 1) * 85}%`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: sceneSnap(1 / (COUNT - 1)),
        },
      })

      return () => ScrollTrigger.removeEventListener('refreshInit', measure)
    },
    { scope: section },
  )

  const tech = stack[active]

  // El div es de React: el pin de GSAP envuelve la sección en su propio contenedor, y así React
  // no pierde el nodo al cambiar entre la versión de escritorio y la de móvil
  return (
    <div>
      <section ref={section} id="stack" aria-labelledby="stack-title" className="relative h-svh overflow-hidden bg-ink">
        {/* Suelo: un óvalo apenas iluminado donde se apoya el cilindro */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[66%] left-1/2 h-[38%] w-[120%] -translate-x-1/2 rounded-[50%]"
          style={{
            background: `radial-gradient(closest-side, ${paper(9)}, transparent)`,
          }}
        />
        {/* Cono de luz cenital sobre la tarjeta del centro */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-[78%] w-[34vw] -translate-x-1/2"
          style={{
            background: `linear-gradient(to bottom, ${paper(16)}, ${paper(5)} 70%, transparent)`,
            clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)',
            // Bordes suaves con una máscara (antes era un desenfoque, mucho más costoso)
            maskImage: 'linear-gradient(to right, transparent, var(--color-ink) 35%, var(--color-ink) 65%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, var(--color-ink) 35%, var(--color-ink) 65%, transparent)',
          }}
        />
        {/* Halo detrás de la tarjeta activa */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[47%] left-1/2 size-[44vw] -translate-1/2 rounded-full"
          style={{
            background: `radial-gradient(closest-side, ${paper(18)}, transparent)`,
          }}
        />
        {/* Haz fino vertical */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-linear-to-b from-transparent via-paper/45 to-transparent"
        />

        {/* Cilindro */}
        <div className="absolute inset-0 [perspective:1100px]">
          <ul ref={ring} aria-label="Tecnologías" className="absolute top-[47%] left-1/2 [transform-style:preserve-3d]">
            {stack.map((item) => (
              <li key={item.name} className="absolute -translate-1/2 [transform-style:preserve-3d]">
                <div
                  data-card
                  data-active="false"
                  className="group relative aspect-[3/4] w-[clamp(220px,19vw,310px)] rounded-2xl will-change-transform [backface-visibility:hidden]"
                >
                  <div className="relative size-full overflow-hidden rounded-2xl border border-line transition-[border-color] duration-500 group-data-[active=true]:border-paper/60">
                    <TechArt tech={item} caption className="size-full" />
                    {/* Brillo especular: una franja fija que solo se desplaza según el ángulo (sin redibujar) */}
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                      <div
                        data-sheen
                        className="absolute inset-y-0 -left-full w-[300%]"
                        style={{
                          background: `linear-gradient(105deg, transparent 43%, ${paper(13)} 50%, transparent 57%)`,
                        }}
                      />
                    </div>
                    {/* Las tarjetas que no están en el centro quedan en penumbra */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-ink/65 transition-opacity duration-500 group-data-[active=true]:opacity-0"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Viñeteado: oscurece los bordes para llevar la mirada al centro */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 75% 70% at 50% 48%, transparent 55%, var(--color-ink))',
          }}
        />

        {/* Sin título visible: la escena habla sola. El título queda para lectores de pantalla */}
        <h2 id="stack-title" className="sr-only">
          Con qué construyo
        </h2>

        {/* Contador de fases */}
        <div className="pointer-events-none absolute top-8 left-1/2 -translate-x-1/2">
          <p className="font-mono text-sm text-muted" aria-hidden="true">
            <span className="text-paper">{pad(active + 1)}</span> / {pad(COUNT)}
          </p>
        </div>

        {/* Detalle de la tecnología del centro */}
        <div className="absolute inset-x-0 bottom-8 flex justify-center px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
              className="flex max-w-3xl flex-col items-center gap-4 text-center"
            >
              {/* Explica las píldoras y las une con la tarjeta del centro: cambia junto con ella */}
              <p id="stack-detalle" className="text-base text-muted">
                Lo que hago con <span className="font-medium text-paper">{tech.name}</span>
              </p>
              <ul className="flex flex-wrap justify-center gap-2" aria-labelledby="stack-detalle">
                {tech.skills.map((skill) => (
                  <li key={skill}>
                    <Chip>{skill}</Chip>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  )
}
