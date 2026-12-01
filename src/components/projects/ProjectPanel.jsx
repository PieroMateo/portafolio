import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Button from '../ui/Button'

const EASE = [0.22, 1, 0.36, 1]

// Cada bloque entra en cascada; al cambiar de proyecto todo sale junto, rápido y hacia arriba
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
  exit: { opacity: 0, y: -14, transition: { duration: 0.22, ease: 'easeIn' } },
}
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}
const title = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
const reveal = {
  hidden: { y: '105%' },
  show: { y: '0%', transition: { duration: 0.75, ease: EASE } },
}

const pad = (n) => String(n).padStart(2, '0')

/*
 * Panel izquierdo de la escena de la perilla, pensado para leerse en segundos:
 * nombre corto en dos líneas (sólida y con contorno), una línea de qué es, rol y contexto, tres logros,
 * cifras clave (si las hay) y stack. El detalle completo queda en "Ver caso completo".
 */
export default function ProjectPanel({ projects, active }) {
  const project = projects[active]
  const [name, accent] = project.title ?? [project.name, '']
  const metrics = project.metrics?.length >= 2 ? project.metrics : null

  return (
    <div className="relative z-10 flex h-full w-[38vw] max-w-[34rem] flex-col justify-center pt-[clamp(4.5rem,10svh,6rem)] pb-[3svh] pl-10">
      {/* Título de la sección y contador en una sola línea; los números van en mono porque son cifras */}
      <div className="flex items-center gap-4 text-sm text-muted">
        <h2 id="projects-title" className="font-medium text-soft">
          Proyectos
        </h2>
        <span className="h-px w-6 bg-line" aria-hidden="true" />
        <span className="font-mono text-xs text-paper tabular-nums">{pad(active + 1)}</span>
        <span className="relative h-px w-20 overflow-hidden bg-line" aria-hidden="true">
          {/* Se llena con scaleX (no con width): la animación va por transform y no recalcula el layout */}
          <span
            className="absolute inset-0 origin-left bg-accent transition-transform duration-500 ease-out"
            style={{ transform: `scaleX(${(active + 1) / projects.length})` }}
          />
        </span>
        <span className="font-mono text-xs tabular-nums">{pad(projects.length)}</span>
      </div>

      <div className="mt-[clamp(1.25rem,4svh,2.5rem)]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article key={project.slug} variants={container} initial="hidden" animate="show" exit="exit">
            {/*
             * Nombre en dos líneas, con la misma voz que el hero (PIERO / MATEO):
             * Raleway sólida arriba y la segunda parte con contorno. Cada línea sube desde detrás de una máscara.
             */}
            <motion.h3
              variants={title}
              className="font-display text-[clamp(1.9rem,min(3vw,6.4svh),3.2rem)] leading-[0.92] font-extrabold tracking-tightest"
            >
              <span className="sr-only">{project.name}</span>
              <span aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
                <motion.span variants={reveal} className="block">
                  {name.trim()}
                </motion.span>
              </span>
              {accent && (
                <span aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
                  <motion.span variants={reveal} className="text-outline-paper block">
                    {accent}
                  </motion.span>
                </span>
              )}
            </motion.h3>

            <motion.p variants={item} className="mt-3 text-[clamp(0.95rem,1.15vw,1.0625rem)] text-soft">
              {project.tagline ?? project.summary}
            </motion.p>

            {/* Rol, contexto y año: la primera etiqueta va resaltada */}
            {project.tags && (
              <motion.ul variants={item} className="mt-[clamp(0.75rem,2svh,1.1rem)] flex flex-wrap gap-2" aria-label="Rol y contexto">
                {project.tags.map((tag, index) => (
                  <li
                    key={tag}
                    className={`rounded-full border px-2.5 py-1 text-xs ${
                      index === 0 ? 'border-accent text-paper' : 'border-line text-muted'
                    }`}
                  >
                    {tag}
                  </li>
                ))}
              </motion.ul>
            )}

            {/* Tres logros cortos, numerados */}
            {project.highlights && (
              <motion.ol variants={item} className="mt-[clamp(1rem,3svh,1.6rem)] border-t border-line">
                {project.highlights.map((text, index) => (
                  <li
                    key={text}
                    className="grid grid-cols-[2.25rem_1fr] border-b border-line py-[clamp(0.45rem,1.3svh,0.75rem)] text-[clamp(0.875rem,1.05vw,0.95rem)] leading-snug text-paper"
                  >
                    <span className="pt-[0.2em] font-mono text-[10px] text-accent">{pad(index + 1)}</span>
                    {text}
                  </li>
                ))}
              </motion.ol>
            )}

            {/* Cifras clave: solo con datos verificables */}
            {metrics && (
              <motion.dl variants={item} className="mt-[clamp(0.9rem,2.6svh,1.4rem)] flex gap-[clamp(1.5rem,3vw,2.75rem)]">
                {metrics.map(({ value, label }) => (
                  <div key={label}>
                    <dd className="font-display text-[clamp(1.5rem,2.1vw,1.9rem)] leading-none font-extrabold tracking-tightest tabular-nums">
                      {value}
                    </dd>
                    <dt className="mt-1.5 text-xs text-muted">{label}</dt>
                  </div>
                ))}
              </motion.dl>
            )}

            <motion.ul variants={item} className="mt-[clamp(0.9rem,2.6svh,1.4rem)] flex flex-wrap gap-1.5" aria-label="Stack">
              {project.stack.map((tech) => (
                <li key={tech} className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[11px] text-soft">
                  {tech}
                </li>
              ))}
            </motion.ul>

            <motion.div variants={item} className="mt-[clamp(1.1rem,3.2svh,1.9rem)] flex flex-wrap gap-3">
              <Button to={`/proyectos/${project.slug}`} icon={ArrowRight}>
                Ver caso completo
              </Button>
              {project.repo && (
                <Button variant="secondary" href={project.repo} icon={ArrowUpRight}>
                  Código en GitHub
                </Button>
              )}
            </motion.div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  )
}
