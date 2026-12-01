import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import TimelineMarks from './TimelineMarks'
import { profile } from '../../data/profile'
import { gsap, useGSAP } from '../../lib/gsap'
import InkTransition, { INK_BLOBS } from '../ui/InkTransition'

/*
 * Trayectoria (desktop): una escena oscura con un haz de luz que cae sobre una plataforma de roca flotante,
 * dos aros de luz en perspectiva y rocas suspendidas a distintas profundidades.
 * La sección se fija y cada tramo de scroll avanza un hito: los aros giran, la luz se enciende,
 * las rocas se desplazan y el año del hito aparece sobre la plataforma. El mouse inclina la escena por capas.
 */
const items = profile.timeline
const EASE = [0.22, 1, 0.36, 1]

const mix = (color, amount, base = 'transparent') => `color-mix(in srgb, var(--color-${color}) ${amount}%, ${base})`

// Pseudoaleatorio estable: las rocas quedan siempre en el mismo sitio, render tras render
const seeded = (i, n) => (((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1) + 1) % 1

// Silueta irregular de roca: 7 vértices alrededor del centro, a radios distintos
const rockShape = (i) => {
  const points = Array.from({ length: 7 }, (_, k) => {
    const angle = (k / 7) * Math.PI * 2 + seeded(i, k) * 0.5
    const radius = 34 + seeded(i, k + 9) * 16
    return `${50 + Math.cos(angle) * radius}% ${50 + Math.sin(angle) * radius}%`
  })
  return `polygon(${points.join(',')})`
}

// Rocas en tres capas: lejos (pequeñas y difusas), medio y cerca (grandes y nítidas)
const ROCKS = Array.from({ length: 18 }, (_, i) => {
  const layer = i % 3 === 0 ? 'front' : i % 3 === 1 ? 'mid' : 'back'
  const depth = { back: 0.4, mid: 0.8, front: 1.4 }[layer]
  return {
    layer,
    depth,
    left: 4 + seeded(i, 1) * 88,
    top: 6 + seeded(i, 2) * 84,
    size: (14 + seeded(i, 3) * 34) * depth,
    rotate: seeded(i, 4) * 360,
    shape: rockShape(i),
  }
})

const DUST = Array.from({ length: 22 }, (_, i) => ({
  left: 38 + seeded(i, 5) * 24,
  top: 8 + seeded(i, 6) * 50,
  size: 1.5 + seeded(i, 7) * 2.5,
}))

const ROCK_FILL = `linear-gradient(140deg, ${mix('paper', 45, 'var(--color-line)')}, var(--color-surface) 45%, var(--color-ink))`

// Aro de luz en SVG (trazo continuo y suave): un anillo encendido y un destello más brillante que lo recorre
function Ring({ name, width, top, tilt }) {
  return (
    <div className="absolute left-1/2 -translate-x-1/2" style={{ top, width, perspective: '900px' }}>
      <div
        data-anim={`${name}-tilt`}
        className="aspect-square"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt}deg)`,
        }}
      >
        <div data-anim={`${name}-spin`} className="size-full" style={{ transformStyle: 'preserve-3d' }}>
          <svg
            data-anim="ring-idle"
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="size-full overflow-visible"
            style={{
              filter: `drop-shadow(0 0 3px var(--color-paper)) drop-shadow(0 0 14px ${mix('paper', 55)})`,
            }}
          >
            <circle cx="50" cy="50" r="49" fill="none" stroke="var(--color-paper)" strokeOpacity="0.55" strokeWidth="0.45" />
            <circle
              cx="50"
              cy="50"
              r="49"
              fill="none"
              stroke="var(--color-white)"
              strokeWidth="0.9"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="26 74"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default function TimelineScene() {
  const section = useRef(null)
  const [active, setActive] = useState(0)
  const item = items[active]

  useGSAP(
    () => {
      const q = gsap.utils.selector(section)
      const steps = items.length - 1

      // Movimiento en reposo: los aros giran lento y cada roca flota a su ritmo
      q('[data-anim="ring-idle"]').forEach((ring, i) => {
        gsap.to(ring, {
          rotation: i ? -360 : 360,
          duration: 26 + i * 8,
          repeat: -1,
          ease: 'none',
        })
      })
      q('[data-anim="rock-idle"]').forEach((rock, i) => {
        gsap.to(rock, {
          y: gsap.utils.random(-14, 14),
          rotation: `+=${gsap.utils.random(-18, 18)}`,
          duration: gsap.utils.random(4, 7),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.1,
        })
      })
      q('[data-anim="dust"]').forEach((mote) => {
        gsap.to(mote, {
          y: gsap.utils.random(-40, 40),
          opacity: gsap.utils.random(0.15, 0.8),
          duration: gsap.utils.random(3, 6),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })
      gsap.to(q('[data-anim="pedestal-idle"]'), {
        y: -10,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // El mouse inclina la escena: cada capa se desplaza según su profundidad
      const layers = q('[data-layer]').map((layer) => ({
        depth: Number(layer.dataset.layer),
        x: gsap.quickTo(layer, 'x', { duration: 0.9, ease: 'power3.out' }),
        y: gsap.quickTo(layer, 'y', { duration: 0.9, ease: 'power3.out' }),
      }))
      const onMove = (event) => {
        const nx = event.clientX / window.innerWidth - 0.5
        const ny = event.clientY / window.innerHeight - 0.5
        layers.forEach(({ depth, x, y }) => {
          x(nx * 40 * depth)
          y(ny * 26 * depth)
        })
      }
      section.current.addEventListener('pointermove', onMove)

      // Scroll: la sección se fija. Primero la tinta se disipa (REVEAL) y después cada tramo lleva al siguiente hito
      const REVEAL = 1.2
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        onUpdate: () => setActive(gsap.utils.clamp(0, steps, Math.round(tl.time() - REVEAL))),
        scrollTrigger: {
          id: 'trayectoria',
          trigger: section.current,
          start: 'top top',
          end: () => `+=${(steps + REVEAL) * 90}%`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          snap: {
            snapTo: 'labelsDirectional',
            duration: { min: 0.2, max: 0.6 },
            delay: 0.1,
            ease: 'power2.inOut',
          },
        },
      })

      // La escena empieza tapada por la tinta (el mismo negro con el que termina "Sobre mí")
      // y se descubre al bajar: las manchas se encogen hacia los bordes y el humo se abre.
      const ink = q('[data-ink]')
      if (ink.length) {
        tl.addLabel('cubierta', 0)
          .fromTo(q('[data-ink="solid"]'), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: 'power1.out' }, 0)
          .fromTo(q('[data-ink="displace"]'), { attr: { scale: 70 } }, { attr: { scale: 220 }, duration: REVEAL }, 0)
        INK_BLOBS.forEach((blob, i) => {
          // Al revés que al cubrir: la última mancha en llegar es la primera en irse
          const start = (INK_BLOBS.length - 1 - i) * 0.1
          tl.fromTo(
            q(`[data-ink="blob"][data-index="${i}"]`),
            { attr: { r: blob.r } },
            { attr: { r: 0 }, duration: 0.85, ease: 'power2.out' },
            start,
          ).fromTo(
            q(`[data-ink="smoke"][data-index="${i}"]`),
            { attr: { r: blob.r * 1.15 } },
            { attr: { r: 0 }, duration: 1, ease: 'power2.out' },
            start + 0.1,
          )
        })
        // El texto y la escena aparecen mientras la tinta se retira
        tl.from(
          q('[data-anim="reveal"]'),
          {
            autoAlpha: 0,
            y: 30,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
          },
          0.45,
        )
      }

      tl.addLabel('p0', REVEAL)
      for (let i = 0; i < steps; i++) {
        const t = REVEAL + i
        tl.to(q('[data-anim="top-spin"]'), { rotation: `+=120`, duration: 1 }, t)
          .to(q('[data-anim="bottom-spin"]'), { rotation: `-=120`, duration: 1 }, t)
          .to(q('[data-anim="top-tilt"]'), { rotationX: i % 2 ? 76 : 66, duration: 1 }, t)
          .to(q('[data-anim="bottom-tilt"]'), { rotationX: i % 2 ? 80 : 72, duration: 1 }, t)
          // La luz se enciende en cada cambio de hito y vuelve a reposo
          .to(q('[data-anim="beam"]'), { opacity: 1, scaleX: 1.18, duration: 0.35, ease: 'power1.out' }, t + 0.15)
          .to(q('[data-anim="beam"]'), { opacity: 0.55, scaleX: 1, duration: 0.5, ease: 'power1.in' }, t + 0.5)
          .to(q('[data-anim="pedestal-scroll"]'), { y: -24, duration: 0.5, ease: 'power2.out' }, t)
          .to(q('[data-anim="pedestal-scroll"]'), { y: 0, duration: 0.5, ease: 'power2.in' }, t + 0.5)
        q('[data-anim="rock-scroll"]').forEach((rock) => {
          const depth = Number(rock.dataset.depth)
          tl.to(rock, { y: `-=${70 * depth}`, rotation: `+=${30 * depth}`, duration: 1 }, t)
        })
        tl.addLabel(`p${i + 1}`, t + 1)
      }

      return () => section.current?.removeEventListener('pointermove', onMove)
    },
    { scope: section },
  )

  const rocks = (layer) =>
    ROCKS.filter((rock) => rock.layer === layer).map((rock, i) => (
      <div
        key={`${layer}-${i}`}
        data-anim="rock-scroll"
        data-depth={rock.depth}
        className="absolute"
        style={{
          left: `${rock.left}%`,
          top: `${rock.top}%`,
          width: rock.size,
          height: rock.size,
        }}
      >
        <div
          data-anim="rock-idle"
          className="size-full"
          style={{
            clipPath: rock.shape,
            background: ROCK_FILL,
            transform: `rotate(${rock.rotate}deg)`,
            filter: layer === 'back' ? 'blur(1.5px) brightness(0.7)' : layer === 'front' ? 'brightness(1.1)' : 'none',
          }}
        />
      </div>
    ))

  // El div es de React: el pin de GSAP envuelve la sección en su propio contenedor, y así React
  // no pierde el nodo al cambiar entre la versión de escritorio y la de móvil
  return (
    <div>
      <section
        ref={section}
        id="trayectoria"
        aria-labelledby="timeline-title"
        // -mt-[100svh]: empieza justo bajo la escena fijada de "Sobre mí", así su tinta y esta se relevan sin pantalla vacía
        className="relative -mt-[100svh] h-svh overflow-hidden bg-ink"
      >
        {/* Escena */}
        <div data-anim="reveal" className="pointer-events-none absolute inset-y-0 right-0 w-[64vw]" aria-hidden="true">
          <div data-layer="0.5" className="absolute inset-0">
            {rocks('back')}
          </div>

          <div data-layer="0.9" className="absolute inset-0">
            {/* Resplandor del piso bajo la plataforma */}
            <div
              className="absolute top-[74%] left-1/2 h-[16%] w-[70%] -translate-x-1/2 rounded-[50%] blur-3xl"
              style={{
                background: `radial-gradient(ellipse, ${mix('paper', 16)}, transparent 70%)`,
              }}
            />

            {/* Haz de luz: un trapecio difuso que cae sobre la plataforma */}
            <div
              data-anim="beam"
              className="absolute top-0 left-1/2 h-[62%] w-[42%] -translate-x-1/2 opacity-55 mix-blend-screen blur-2xl"
              style={{
                clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)',
                background: `linear-gradient(to bottom, ${mix('white', 8)}, ${mix('white', 45)} 55%, ${mix('white', 18)})`,
              }}
            />

            <Ring name="top" width="62%" top="2%" tilt={76} />

            {DUST.map((mote, i) => (
              <span
                key={i}
                data-anim="dust"
                className="absolute rounded-full bg-paper opacity-40"
                style={{
                  left: `${mote.left}%`,
                  top: `${mote.top}%`,
                  width: mote.size,
                  height: mote.size,
                  boxShadow: `0 0 6px ${mix('paper', 80)}`,
                }}
              />
            ))}

            {rocks('mid')}

            {/* Plataforma de roca flotante con el año del hito encima */}
            <div data-anim="pedestal-scroll" className="absolute top-[47%] left-1/2 w-[38%] -translate-x-1/2">
              <div data-anim="pedestal-idle">
                <div className="relative flex h-[clamp(7rem,13vw,11rem)] items-end justify-center">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={active}
                      className={`font-display leading-[0.8] font-extrabold tracking-tightest whitespace-nowrap text-paper ${
                        // Las etiquetas largas (2023–24, 2026-1) bajan de tamaño para caber sobre la plataforma
                        item.stage.length > 4 ? 'text-[clamp(3.25rem,5.4vw,5.5rem)]' : 'text-[clamp(4.5rem,9vw,8.5rem)]'
                      }`}
                      style={{ textShadow: `0 0 30px ${mix('paper', 35)}` }}
                      initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -30, filter: 'blur(12px)' }}
                      transition={{ duration: 0.55, ease: EASE }}
                    >
                      {item.stage}
                    </motion.p>
                  </AnimatePresence>
                </div>
                {/* Cara superior iluminada por el haz */}
                <div
                  className="relative z-10 -mt-1 aspect-[5/1] w-full rounded-[50%]"
                  style={{
                    background: `radial-gradient(ellipse at 50% 35%, ${mix('paper', 55, 'var(--color-line)')}, var(--color-line) 45%, var(--color-surface) 75%)`,
                    boxShadow: `0 0 40px ${mix('paper', 18)}`,
                  }}
                />
                {/* Cuerpo de roca con borde inferior irregular */}
                <div
                  className="-mt-[9%] aspect-[5/1.6] w-full"
                  style={{
                    clipPath: 'polygon(0 18%, 100% 18%, 96% 52%, 88% 70%, 74% 66%, 63% 88%, 50% 100%, 38% 84%, 26% 90%, 14% 68%, 5% 55%)',
                    background: `linear-gradient(to bottom, var(--color-line), var(--color-surface) 40%, var(--color-ink))`,
                  }}
                />
              </div>
            </div>

            <Ring name="bottom" width="54%" top="44%" tilt={80} />
          </div>

          <div data-layer="1.6" className="absolute inset-0">
            {rocks('front')}
          </div>
        </div>

        {/* Panel de texto */}
        <div
          data-anim="reveal"
          className="relative z-10 flex h-full w-[40vw] max-w-[36rem] flex-col justify-center pt-[clamp(4rem,9svh,5.5rem)] pl-10"
        >
          <h2
            id="timeline-title"
            className="font-display text-[clamp(2.75rem,5vw,4.75rem)] leading-[0.95] font-extrabold tracking-tightest"
          >
            Trayectoria
          </h2>

          {/* Los cuatro hitos: el activo se ilumina y su riel se llena */}
          <ol className="mt-[clamp(1.25rem,4svh,2.5rem)] border-l border-line">
            {items.map((entry, index) => (
              <li
                key={entry.title}
                aria-current={index === active ? 'step' : undefined}
                className={`relative grid grid-cols-[5.5rem_1fr] items-baseline gap-3 py-[clamp(0.35rem,1.1svh,0.6rem)] pl-5 transition-colors duration-300 ${
                  index === active ? 'text-paper' : 'text-muted'
                }`}
              >
                <span
                  className={`absolute top-0 -left-px h-full w-px bg-paper transition-opacity duration-300 ${
                    index === active ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs">{entry.period}</span>
                <span className="font-medium">{entry.title}</span>
              </li>
            ))}
          </ol>

          {/* Capítulo activo: una frase y sus marcas (el título ya se lee en el riel) */}
          <div className="mt-[clamp(1.25rem,4svh,2.25rem)] min-h-[9rem]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <h3 className="sr-only">
                  {item.period}: {item.title}
                </h3>
                <p className="max-w-[44ch] text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-soft">{item.text}</p>
                {item.marks.length > 0 && (
                  <div className="mt-4">
                    <TimelineMarks marks={item.marks} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        {/* Tinta que cubre la escena al llegar y se disipa con el scroll */}
        <InkTransition className="z-20" />
      </section>
    </div>
  )
}
