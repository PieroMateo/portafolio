import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { projects, coverShots } from '../../data/projects'
import { gsap, useGSAP } from '../../lib/gsap'
import ProjectPanel from './ProjectPanel'
import ShotFrame from './ShotFrame'
import KnobFace, { RING_INNER } from './KnobFace'
import DialScale, { SCALE_START } from './DialScale'

/*
 * Escena 4 (desktop): una perilla en 3D que gira con el scroll, como si se sintonizara cada proyecto.
 * El aro metálico rodea un túnel de anillos que se hunde hacia una luz azul; cada captura se
 * proyecta desde el fondo de ese túnel y, al cambiar de proyecto, vuelve a hundirse en él.
 */
const STEP = projects.length > 1 ? Math.min(60, 270 / (projects.length - 1)) : 0
// La muesca está dibujada arriba (-90°): este giro inicial la apunta al primer proyecto de la escala
const OFFSET = SCALE_START + 90

// Inclinación de toda la perilla y profundidades (px) de cada capa
// El lado izquierdo se aleja: se ve el canto grueso del aro a la derecha, como en la referencia
const TILT = 'rotateY(-36deg) rotateX(9deg)'
// Profundidad de las capturas en reposo: 0 para que se dibujen a tamaño real, sin reescalar (más nítidas)
const CARD_Z = 0
const DEEP_Z = -240 // fondo del túnel, de donde salen y adonde vuelven las capturas
const TUNNEL = [
  { inset: '17%', z: -40 },
  { inset: '20%', z: -90 },
  { inset: '23%', z: -140 },
  { inset: '26%', z: -190 },
]
const THICKNESS = [-5, -10, -15, -20, -25, -30] // capas que dan grosor al aro

const mix = (color, amount, base = 'transparent') => `color-mix(in srgb, var(--color-${color}) ${amount}%, ${base})`

// Recorta un círculo a forma de aro: transparente hasta `inner` (% del radio). La máscara solo usa la opacidad del color
const ringMask = (inner) => {
  const mask = `radial-gradient(circle closest-side, transparent ${inner}%, var(--color-ink) ${inner + 0.4}%)`
  return { maskImage: mask, WebkitMaskImage: mask }
}
const RING = ringMask((RING_INNER / 500) * 100)

// Metal cepillado: al girar, el degradado cónico mueve los reflejos como en una perilla real
const BRUSHED_METAL = `conic-gradient(from 200deg,
  var(--color-edge), var(--color-muted) 6%, var(--color-line) 16%, var(--color-ink) 28%,
  var(--color-edge) 40%, var(--color-paper) 47%, var(--color-edge) 53%, var(--color-ink) 66%,
  var(--color-line) 80%, var(--color-muted) 92%, var(--color-edge))`
// Luz fija de la escena (no gira): brillo en la parte superior y reflejo azul abajo a la derecha
const KEY_LIGHT = `radial-gradient(ellipse 70% 45% at 50% 0%, ${mix('white', 45)}, transparent 60%),
  radial-gradient(circle at 85% 80%, ${mix('accent', 45)}, transparent 45%)`
// Reflejo especular: un arco brillante fijo en la parte superior del aro
const SPECULAR = `conic-gradient(from -55deg, transparent, ${mix('white', 70)} 55deg, transparent 110deg, transparent)`
const CORE_LIGHT = `radial-gradient(circle, ${mix('accent', 70, 'var(--color-white)')} 0%,
  ${mix('accent', 45, 'var(--color-ink)')} 22%, ${mix('accent', 14, 'var(--color-ink)')} 48%, var(--color-ink) 72%)`
const BEAM = `radial-gradient(circle, ${mix('white', 75)} 0%, ${mix('accent', 55)} 28%, transparent 62%)`

// Con la transformación 3D el navegador cree que las capturas están fuera de pantalla y no las carga en diferido
const EAGER = { loading: 'eager' }

const layer = (z, extra = {}) => ({
  transform: `translateZ(${z}px)`,
  ...extra,
})

// Haz de proyección: cortes translúcidos que van del fondo del túnel (centro) a la captura (izquierda)
const CONE = Array.from({ length: 6 }, (_, k) => {
  const t = k / 5
  return {
    z: DEEP_Z + 30 + t * (CARD_Z - DEEP_Z - 60),
    left: 50 - 20 * t,
    width: 18 + 60 * t,
  }
})

// Motas de polvo flotando en la luz del túnel (posiciones fijas para que no cambien en cada render)
const DUST = Array.from({ length: 16 }, (_, i) => {
  const seed = (n) => (((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1) + 1) % 1
  return {
    left: 28 + seed(1) * 44,
    top: 26 + seed(2) * 48,
    z: -200 + seed(3) * 280,
    size: 2 + seed(4) * 3,
  }
})

const fadeMask = (mask) => ({ maskImage: mask, WebkitMaskImage: mask })
const hairline = (direction) => `linear-gradient(${direction}, transparent, ${mix('paper', 10)} 25%, ${mix('paper', 10)} 75%, transparent)`

export default function ProjectsKnob() {
  const section = useRef(null)
  const rotor = useRef(null)
  const progress = useRef(null)
  const [active, setActive] = useState(0)
  const project = projects[active]

  useGSAP(
    () => {
      const q = gsap.utils.selector(section)
      const cards = q('[data-anim="card"]')
      const glow = q('[data-anim="glow"]')
      const beam = q('[data-anim="beam"]')

      gsap.set(rotor.current, { rotation: OFFSET })
      gsap.set(cards, { xPercent: -50, yPercent: -50, z: CARD_Z })
      gsap.set(cards.slice(1), { autoAlpha: 0 })

      // Motas de polvo: cada una flota a su ritmo, en bucle
      q('[data-anim="dust"]').forEach((mote) => {
        gsap.set(mote, { z: Number(mote.dataset.z) })
        gsap.to(mote, {
          x: gsap.utils.random(-24, 24),
          y: gsap.utils.random(-30, 30),
          opacity: gsap.utils.random(0.15, 0.75),
          duration: gsap.utils.random(4, 8),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })

      // La luz azul se intensifica mientras la perilla gira y vuelve a reposo al soltar
      const glowTo = gsap.quickTo(glow, 'opacity', {
        duration: 0.5,
        ease: 'power2.out',
      })
      let settle
      const onScroll = (self) => {
        glowTo(gsap.utils.clamp(0.45, 1, 0.45 + Math.abs(self.getVelocity()) / 2500))
        clearTimeout(settle)
        settle = setTimeout(() => glowTo(0.45), 160)
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        onUpdate: () => {
          const rotation = gsap.getProperty(rotor.current, 'rotation') - OFFSET
          // El arco azul de la escala se llena desde el primer proyecto hasta el actual
          if (progress.current)
            progress.current.style.strokeDashoffset = 1 - gsap.utils.clamp(0, 1, rotation / (STEP * (projects.length - 1) || 1))
          setActive(gsap.utils.clamp(0, projects.length - 1, Math.round(rotation / (STEP || 1))))
        },
        scrollTrigger: {
          id: 'proyectos',
          trigger: section.current,
          start: 'top top',
          end: () => `+=${(projects.length - 1) * 100}%`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: onScroll,
          // Siempre se detiene con un proyecto sintonizado
          snap: {
            snapTo: 'labelsDirectional',
            duration: { min: 0.2, max: 0.6 },
            delay: 0.1,
            ease: 'power2.inOut',
          },
        },
      })

      tl.addLabel('p0', 0)
      cards.slice(1).forEach((card, i) => {
        tl.to(rotor.current, { rotation: OFFSET + (i + 1) * STEP, duration: 1 }, i)
          // La captura actual se hunde en el túnel y se apaga…
          .fromTo(
            cards[i],
            { filter: 'blur(0px)' },
            {
              z: DEEP_Z,
              scale: 0.7,
              autoAlpha: 0,
              filter: 'blur(12px)',
              duration: 0.5,
              ease: 'power2.in',
              immediateRender: false,
            },
            i + 0.05,
          )
          // …un destello en el centro…
          .to(beam, { opacity: 1, duration: 0.25, ease: 'power1.out' }, i + 0.25)
          .to(beam, { opacity: 0, duration: 0.4, ease: 'power1.in' }, i + 0.55)
          // …y la siguiente sale del fondo y se abre como un haz
          .fromTo(
            card,
            // El recorte deja un margen negativo para que la sombra de la captura no se corte
            {
              z: DEEP_Z,
              scale: 0.7,
              autoAlpha: 0,
              clipPath: 'inset(50% -40% 50% -40%)',
              filter: 'blur(12px)',
            },
            {
              z: CARD_Z,
              scale: 1,
              autoAlpha: 1,
              clipPath: 'inset(-20% -40% -20% -40%)',
              filter: 'blur(0px)',
              duration: 0.55,
              ease: 'power3.out',
              immediateRender: false,
            },
            i + 0.35,
          )
          // En reposo, sin filtro: así el navegador dibuja la captura nítida, a su tamaño real
          .set(card, { filter: 'none' }, i + 0.9)
          .addLabel(`p${i + 1}`, i + 1)
      })

      return () => clearTimeout(settle)
    },
    { scope: section },
  )

  // El div es de React: el pin de GSAP envuelve la sección en su propio contenedor, y así React
  // no pierde el nodo al cambiar entre la versión de escritorio y la de móvil
  return (
    <div>
      <section ref={section} id="proyectos" aria-labelledby="projects-title" className="relative h-svh overflow-hidden bg-ink">
        {/* Fondo: retícula de plano técnico que se desvanece hacia los bordes, y una cruz por el centro de la perilla */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(${mix('paper', 16)} 1px, transparent 1.5px)`,
            backgroundSize: '28px 28px',
            ...fadeMask('radial-gradient(ellipse 50% 62% at 69% 52%, var(--color-ink) 15%, transparent 75%)'),
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-[52%] right-0 left-[38vw] h-px"
          style={{ background: hairline('90deg') }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-[69vw] w-px"
          style={{ background: hairline('180deg') }}
          aria-hidden="true"
        />

        {/* Número gigante del proyecto, solo contorno y muy tenue */}
        <div className="pointer-events-none absolute right-[2vw] -bottom-[6svh]" aria-hidden="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={project.number}
              className="text-outline-paper block font-display text-[min(44svh,24vw)] leading-[0.8] font-extrabold tracking-tightest"
              initial={{ y: '35%', opacity: 0 }}
              animate={{ y: 0, opacity: 0.1 }}
              exit={{ y: '-35%', opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {project.number}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* La perilla: tamaño ligado al alto y al ancho para que la escala siempre quepa */}
        <div
          className="absolute top-[52%] left-[69vw] size-[min(80svh,46vw)] -translate-x-1/2 -translate-y-1/2"
          style={{ perspective: '1600px' }}
        >
          {/* Sombra y reflejo de luz en el "piso" bajo la perilla */}
          <div
            className="pointer-events-none absolute top-[97%] left-1/2 h-[16%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] blur-2xl"
            style={{
              background: `radial-gradient(ellipse, ${mix('accent', 22)}, ${mix('shade', 60)} 45%, transparent 72%)`,
            }}
            aria-hidden="true"
          />

          <div className="absolute inset-0" style={{ transform: TILT, transformStyle: 'preserve-3d' }}>
            {/* Túnel: fondo iluminado y anillos que se alejan */}
            <div className="absolute inset-[22%] rounded-full" style={layer(DEEP_Z, { background: CORE_LIGHT })} aria-hidden="true" />
            <div
              data-anim="glow"
              className="absolute inset-[22%] rounded-full opacity-45"
              style={layer(DEEP_Z + 10, {
                background: `radial-gradient(circle, ${mix('accent', 80)}, transparent 65%)`,
              })}
              aria-hidden="true"
            />
            <div
              data-anim="beam"
              className="absolute inset-[12%] rounded-full opacity-0"
              style={layer(-60, { background: BEAM })}
              aria-hidden="true"
            />
            {TUNNEL.map(({ inset, z }) => (
              <div
                key={z}
                className="absolute rounded-full border-2 border-paper/15"
                style={layer(z, {
                  inset,
                  boxShadow: `inset 0 0 40px ${mix('accent', 30)}, 0 0 24px ${mix('accent', 20)}`,
                })}
                aria-hidden="true"
              />
            ))}

            {/* Haz de proyección: se intensifica junto con la luz azul */}
            {CONE.map(({ z, left, width }) => (
              <div
                key={z}
                data-anim="glow"
                className="pointer-events-none absolute top-1/2 aspect-[16/10] rounded-lg border opacity-45"
                style={{
                  left: `${left}%`,
                  width: `${width}%`,
                  transform: `translate(-50%, -50%) translateZ(${z}px)`,
                  background: mix('accent', 6),
                  borderColor: mix('accent', 14),
                }}
                aria-hidden="true"
              />
            ))}

            {DUST.map(({ left, top, z, size }, i) => (
              <span
                key={i}
                data-anim="dust"
                data-z={z}
                className="pointer-events-none absolute rounded-full bg-paper opacity-40"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  width: size,
                  height: size,
                  boxShadow: `0 0 8px ${mix('accent', 80)}`,
                }}
                aria-hidden="true"
              />
            ))}

            {/* Grosor del aro: copias más oscuras apiladas detrás de la cara */}
            {THICKNESS.map((z) => (
              <div key={z} className="absolute inset-0 rounded-full bg-line" style={layer(z, RING)} aria-hidden="true" />
            ))}

            <DialScale projects={projects} active={active} step={STEP} progressRef={progress} />

            {/* Cara giratoria: metal cepillado + marcas */}
            <div ref={rotor} className="absolute inset-0 rounded-full">
              <div className="absolute inset-0 rounded-full" style={{ background: BRUSHED_METAL, ...RING }} />
              <KnobFace />
            </div>

            {/* Luz fija: resplandor sobre la perilla, reflejo superior en el metal y halo azul interior */}
            <div
              className="pointer-events-none absolute -top-[8%] left-1/2 h-[22%] w-[60%] -translate-x-1/2 rounded-[50%] blur-3xl"
              style={layer(-10, {
                background: `radial-gradient(ellipse, ${mix('white', 22)}, ${mix('accent', 18)} 45%, transparent 70%)`,
              })}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-full"
              style={layer(1, { background: KEY_LIGHT, ...RING })}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-full mix-blend-screen"
              style={layer(1.5, { background: SPECULAR, ...RING })}
              aria-hidden="true"
            />
            <div
              data-anim="glow"
              className="pointer-events-none absolute inset-[14%] rounded-full border border-accent/60 opacity-45"
              style={layer(2, {
                boxShadow: `0 0 36px 6px ${mix('accent', 55)}, inset 0 0 36px 6px ${mix('accent', 45)}`,
              })}
              aria-hidden="true"
            />
          </div>

          {/*
           * Capturas proyectadas: van en una capa propia, de frente al usuario (sin la inclinación de la perilla),
           * para que los diseños se lean sin deformarse. Conservan la profundidad para entrar y salir del túnel.
           */}
          <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
            {projects.map((item, index) => {
              const shots = coverShots(item)
              return (
                <div key={item.slug} data-anim="card" className="absolute top-1/2 left-[33%] w-[min(33vw,600px)]">
                  {shots[1] && (
                    <div
                      className="absolute inset-0 translate-x-[5%] -translate-y-[8%] scale-[0.96] overflow-hidden rounded-xl brightness-50"
                      aria-hidden="true"
                    >
                      <ShotFrame
                        shot={shots[1]}
                        slug={item.slug}
                        tabIndex={-1}
                        className="pointer-events-none"
                        natural
                        useCover
                        imageProps={EAGER}
                      />
                    </div>
                  )}
                  <ShotFrame
                    shot={shots[0]}
                    slug={item.slug}
                    tabIndex={index === active ? 0 : -1}
                    natural
                    useCover
                    imageProps={EAGER}
                    className="relative shadow-[0_30px_80px_color-mix(in_srgb,var(--color-shade)_65%,transparent)]"
                  />
                </div>
              )
            })}
          </div>
        </div>

        <ProjectPanel projects={projects} active={active} />
      </section>
    </div>
  )
}
