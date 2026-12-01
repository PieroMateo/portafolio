import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { getProject, projects, readyShots } from '../data/projects'
import { MEDIA } from '../lib/gsap'
import useMediaQuery from '../hooks/useMediaQuery'
import Button from '../components/ui/Button'
import Chip from '../components/ui/Chip'
import ProjectScene from '../components/project/ProjectScene'
import ProjectGallery from '../components/project/ProjectGallery'
import NotFound from './NotFound'

/*
 * Caso de un proyecto. En escritorio abre con la escena fijada (ProjectScene); en móvil, tablet
 * o con movimiento reducido, el mismo contenido apilado. Debajo, en ambos: galería y siguiente proyecto.
 */
const enter = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-10% 0px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
}

function ProjectStacked({ project }) {
  const shot = readyShots(project)[0]
  const [first, accent] = project.title

  return (
    <header className="px-5 pt-28 md:px-10 md:pt-36">
      <Link to="/#proyectos" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-paper">
        <ArrowLeft size={16} aria-hidden="true" />
        Volver a proyectos
      </Link>

      <motion.div className="mt-10" {...enter}>
        <h1 className="font-display text-[clamp(3rem,13vw,6.5rem)] leading-[0.88] font-extrabold tracking-tightest">
          <span className="block">{first.trim()}</span>
          <span className="text-outline-paper block">{accent.trim()}</span>
          <span className="sr-only">: {project.name}</span>
        </h1>
        <p className="mt-5 text-lg font-bold">{project.type}</p>
        <p className="mt-2 leading-relaxed text-soft">{project.tagline}</p>
      </motion.div>

      {shot && (
        <motion.img
          {...enter}
          src={shot.cover ?? shot.src}
          alt={shot.alt}
          className="mt-10 aspect-[16/10] w-full rounded-2xl border border-line object-cover object-top"
        />
      )}

      <motion.section {...enter} className="mt-16" aria-labelledby="problema">
        <h2 id="problema" className="font-display text-4xl font-extrabold tracking-tightest">
          El problema
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-soft">{project.problem}</p>
      </motion.section>

      <motion.section {...enter} className="mt-14" aria-labelledby="que-hice">
        <h2 id="que-hice" className="font-display text-4xl font-extrabold tracking-tightest">
          Qué hice
        </h2>
        <ol className="mt-5 space-y-4">
          {project.contributions.map((item) => (
            <li key={item} className="border-l border-line pl-5 leading-relaxed text-soft">
              {item}
            </li>
          ))}
        </ol>
        {project.metrics?.length >= 2 && (
          <dl className="mt-8 flex flex-wrap gap-10">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dd className="font-mono text-4xl">{metric.value}</dd>
                <dt className="mt-1 text-sm text-muted">{metric.label}</dt>
              </div>
            ))}
          </dl>
        )}
      </motion.section>

      <motion.section {...enter} className="mt-14" aria-labelledby="stack-proyecto">
        <h2 id="stack-proyecto" className="font-display text-4xl font-extrabold tracking-tightest">
          Con qué lo hice
        </h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li key={item}>
              <Chip>{item}</Chip>
            </li>
          ))}
        </ul>
        <p className="mt-5 leading-relaxed text-soft">{project.summary}</p>
        {project.repo && (
          <Button variant="secondary" href={project.repo} icon={ArrowUpRight} className="mt-6">
            Código en GitHub
          </Button>
        )}
      </motion.section>
    </header>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  const cinematic = useMediaQuery(MEDIA.cinematic)

  useEffect(() => {
    if (project) document.title = `${project.name}, Piero Mateo`
  }, [project])

  if (!project) return <NotFound />

  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]
  const shots = readyShots(project)

  return (
    <main key={project.slug}>
      {cinematic ? <ProjectScene project={project} /> : <ProjectStacked project={project} />}

      <div className="px-5 pb-24 md:px-10">
        {shots.length > 0 && (
          <motion.section {...enter} aria-labelledby="galeria" className="mt-24 lg:mt-32">
            <div className="flex items-end justify-between gap-6">
              <h2 id="galeria" className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-none font-extrabold tracking-tightest">
                Capturas
              </h2>
              <p className="text-sm text-muted">Haz clic en una para verla completa.</p>
            </div>
            <ProjectGallery shots={shots} />
          </motion.section>
        )}

        <Link to={`/proyectos/${next.slug}`} className="group mt-28 block border-t border-line pt-10">
          <span className="text-sm font-medium text-muted">Siguiente proyecto</span>
          <span className="mt-4 flex items-center justify-between gap-6 font-display text-[clamp(2rem,5vw,4.5rem)] leading-[0.95] font-extrabold tracking-tightest">
            <span className="group-hover:underline group-hover:decoration-2 group-hover:underline-offset-8">{next.name}</span>
            <ArrowRight className="size-10 shrink-0 transition-transform group-hover:translate-x-2 md:size-16" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </main>
  )
}
