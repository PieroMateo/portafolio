import { stack } from '../data/stack'
import { MEDIA } from '../lib/gsap'
import useMediaQuery from '../hooks/useMediaQuery'
import TechCard from '../components/ui/TechCard'
import Reveal from '../components/ui/Reveal'
import StackCylinder from '../components/stack/StackCylinder'

/*
 * Escena 3: Stack. En escritorio, cilindro cóncavo que gira con el scroll (StackCylinder);
 * en móvil, tablet o con movimiento reducido, un carrusel con scroll-snap.
 */
export default function Stack() {
  const cinematic = useMediaQuery(MEDIA.cinematic)
  if (cinematic) return <StackCylinder />

  return (
    <section id="stack" aria-labelledby="stack-title" className="overflow-hidden bg-ink py-24">
      <Reveal className="flex flex-col gap-6 px-5 md:flex-row md:items-end md:justify-between md:px-10">
        <h2 id="stack-title" className="sr-only">
          Con qué construyo
        </h2>
        <p className="max-w-xs text-base text-muted">Qué hago con cada tecnología y en qué proyecto la usé. Desliza para ver todas.</p>
      </Reveal>

      <div
        role="region"
        aria-label="Tecnologías"
        tabIndex={0}
        className="mt-12 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 scrollbar-none md:scroll-px-10 md:px-10"
      >
        {stack.map((tech) => (
          <TechCard key={tech.name} tech={tech} />
        ))}
      </div>
    </section>
  )
}
