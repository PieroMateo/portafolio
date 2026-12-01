import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP } from '../../lib/gsap'
import { countUpVars } from '../../lib/animations'
import { readyShots } from '../../data/projects'
import Button from '../ui/Button'
import Chip from '../ui/Chip'

/*
 * Caso de un proyecto en escritorio: una escena fijada que avanza por fases con el scroll.
 * La captura del proyecto es el objeto protagonista: flota en 3D delante de un aro de luz
 * (el mismo lenguaje que la perilla de Proyectos) y en cada fase gira y se desplaza
 * para dejar sitio al texto, como una pieza en una vitrina.
 *   0. Entrada: nombre en grande, tipo y resumen; la captura al centro.
 *   1. El problema: la captura gira y se va a la derecha; el texto entra por la izquierda.
 *   2. Qué hice: la tarjeta se voltea y muestra la segunda captura; aportes y cifras.
 *   3. Stack y enlaces.
 * Al soltar el scroll siempre se detiene en una fase.
 */
const paper = (amount) => `color-mix(in srgb, var(--color-paper) ${amount}%, transparent)`

export default function ProjectScene({ project }) {
  const section = useRef(null)
  const shots = readyShots(project)
  const front = shots[0]
  const back = shots[1] ?? shots[0]
  const [first, accent] = project.title

  useGSAP(
    () => {
      const q = gsap.utils.selector(section)

      // Pose de reposo: de tres cuartos, como una pieza en vitrina
      gsap.set(q('[data-card]'), { rotationY: -14, rotationX: 4 })

      // Entrada al cargar
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from(q('[data-ring]'), { scale: 0.6, autoAlpha: 0, duration: 1.4 }, 0)
        .from(q('[data-card]'), { y: 60, autoAlpha: 0, rotationY: -40, duration: 1.4 }, 0.15)
        .from(q('[data-intro] > *'), { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 0.4)

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 1 },
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: '+=320%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          snap: {
            snapTo: 'labelsDirectional',
            duration: { min: 0.25, max: 0.7 },
            delay: 0.1,
            ease: 'power2.inOut',
          },
        },
      })

      tl.addLabel('intro')
        // 1. El problema
        .to(q('[data-intro]'), { autoAlpha: 0, y: -40, duration: 0.5 }, 'intro')
        .to(q('[data-stage]'), { xPercent: 24 }, 'intro')
        .to(q('[data-card]'), { rotationY: -32, rotationX: 4, scale: 0.92 }, 'intro')
        .fromTo(
          q('[data-phase="problema"] > *'),
          { autoAlpha: 0, x: -40 },
          { autoAlpha: 1, x: 0, stagger: 0.08, duration: 0.5 },
          'intro+=0.5',
        )
        .addLabel('problema')
        // 2. Qué hice: la tarjeta se voltea
        .to(q('[data-phase="problema"]'), { autoAlpha: 0, x: -30, duration: 0.4 }, 'problema')
        .to(q('[data-card]'), { rotationY: 180 - 24, rotationX: 2, scale: 0.92 }, 'problema')
        .to(q('[data-ring]'), { rotation: 90, scale: 1.06 }, 'problema')
        .fromTo(
          q('[data-phase="hice"] [data-item]'),
          { autoAlpha: 0, x: -40 },
          { autoAlpha: 1, x: 0, stagger: 0.12, duration: 0.5 },
          'problema+=0.45',
        )
        .from(q('[data-phase="hice"] [data-count]'), countUpVars({ duration: 0.6 }), 'problema+=0.6')
        .addLabel('hice')
        // 3. Stack y enlaces: la tarjeta vuelve casi de frente
        .to(q('[data-phase="hice"]'), { autoAlpha: 0, x: -30, duration: 0.4 }, 'hice')
        .to(q('[data-card]'), { rotationY: 180 - 12, rotationX: 0, scale: 1 }, 'hice')
        .to(q('[data-ring]'), { rotation: 180, scale: 1 }, 'hice')
        .fromTo(q('[data-phase="stack"] > *'), { autoAlpha: 0, x: -40 }, { autoAlpha: 1, x: 0, stagger: 0.08, duration: 0.5 }, 'hice+=0.45')
        .addLabel('stack')

      gsap.set(q('[data-phase="hice"]'), { autoAlpha: 1 })
    },
    { scope: section, dependencies: [project.slug], revertOnUpdate: true },
  )

  // El div es de React: el pin de GSAP envuelve la sección en su propio contenedor, y así React
  // no pierde el nodo al cambiar entre la versión de escritorio y la de móvil
  return (
    <div>
      <section ref={section} aria-labelledby="project-title" className="relative h-svh overflow-hidden bg-ink">
        {/* Halo general y viñeteado */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 size-[70vw] -translate-1/2 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(closest-side, ${paper(10)}, transparent)`,
          }}
        />

        {/* Escenario: aro de luz y captura, se mueven juntos */}
        <div data-stage className="absolute inset-0 grid place-items-center [perspective:1400px]">
          <div
            data-ring
            aria-hidden="true"
            className="absolute size-[min(76svh,48vw)] rounded-full border-[3px] border-paper/90 shadow-[0_0_40px_var(--color-paper),0_0_120px_-20px_var(--color-paper),inset_0_0_40px_-10px_var(--color-paper)]"
          >
            {/* Corte en el aro: le da dirección al girar */}
            <span className="absolute top-1/2 -left-2 h-16 w-4 -translate-y-1/2 bg-ink" />
          </div>

          <div data-card className="relative aspect-[16/10] w-[min(52vw,860px)] [transform-style:preserve-3d]">
            {[front, back].map((shot, i) => (
              <figure
                key={i}
                className="absolute inset-0 overflow-hidden rounded-2xl border border-line bg-shade shadow-[0_40px_80px_-20px_var(--color-shade)] [backface-visibility:hidden]"
                style={i === 1 ? { transform: 'rotateY(180deg)' } : undefined}
              >
                <img src={shot.cover ?? shot.src} alt={i === 0 ? shot.alt : ''} className="size-full object-cover object-top" />
                {/* Reflejo de la luz del aro sobre el vidrio */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `linear-gradient(115deg, ${paper(10)}, transparent 35%, transparent 70%, ${paper(6)})`,
                  }}
                />
              </figure>
            ))}
          </div>
        </div>

        <Link
          to="/#proyectos"
          className="absolute top-24 left-10 z-20 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-paper"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Volver a proyectos
        </Link>

        {/* 0. Entrada */}
        <div data-intro className="pointer-events-none absolute bottom-14 left-10 z-10 max-w-3xl">
          <h1
            id="project-title"
            className="font-display text-[clamp(3.5rem,min(8vw,15svh),9rem)] leading-[0.85] font-extrabold tracking-tightest"
          >
            <span className="block">{first.trim()}</span>
            <span className="text-outline-paper block">{accent.trim()}</span>
            <span className="sr-only">: {project.name}</span>
          </h1>
          <p className="mt-6 text-lg font-bold">{project.type}</p>
          <p className="mt-2 max-w-md leading-relaxed text-soft">{project.tagline}</p>
        </div>

        {/* Textos de cada fase, a la izquierda */}
        <div className="pointer-events-none absolute inset-y-0 left-10 z-10 flex w-[min(40vw,560px)] items-center">
          <div data-phase="problema" className="absolute">
            <p className="font-mono text-sm text-muted">01</p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,4vw,3.75rem)] leading-none font-extrabold tracking-tightest">
              El problema
            </h2>
            <p className="mt-6 text-xl leading-relaxed text-soft">{project.problem}</p>
          </div>

          <div data-phase="hice" className="invisible absolute">
            <p data-item className="font-mono text-sm text-muted">
              02
            </p>
            <h2 data-item className="mt-3 font-display text-[clamp(2.5rem,4vw,3.75rem)] leading-none font-extrabold tracking-tightest">
              Qué hice
            </h2>
            <ol className="mt-6 space-y-4">
              {project.contributions.map((item) => (
                <li key={item} data-item className="border-l border-line pl-5 leading-relaxed text-soft">
                  {item}
                </li>
              ))}
            </ol>
            {project.metrics?.length >= 2 && (
              <dl data-item className="mt-8 flex gap-10">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dd data-count className="font-mono text-4xl text-paper">
                      {metric.value}
                    </dd>
                    <dt className="mt-1 text-sm text-muted">{metric.label}</dt>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div data-phase="stack" className="pointer-events-auto absolute">
            <p className="font-mono text-sm text-muted">03</p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,4vw,3.75rem)] leading-none font-extrabold tracking-tightest">
              Con qué lo hice
            </h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item}>
                  <Chip>{item}</Chip>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-md leading-relaxed text-soft">{project.summary}</p>
            {project.repo && (
              <Button variant="secondary" href={project.repo} icon={ArrowUpRight} className="mt-8">
                Código en GitHub
              </Button>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
