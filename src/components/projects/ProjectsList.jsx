import { projects, coverShots } from '../../data/projects'
import Reveal from '../ui/Reveal'
import ProjectInfo from './ProjectInfo'
import ShotFrame from './ShotFrame'

// Escena 4 en móvil o con movimiento reducido: un proyecto debajo de otro.
export default function ProjectsList() {
  return (
    <section id="proyectos" aria-labelledby="projects-title" className="bg-ink px-5 py-24 md:px-10">
      <h2
        id="projects-title"
        className="font-display text-[clamp(2.5rem,8vw,7.5rem)] leading-[0.9] font-extrabold tracking-tightest"
      >
        Proyectos
      </h2>

      <div className="mt-14 space-y-24">
        {projects.map((project) => (
          <article key={project.slug} className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
            <Reveal>
              <ShotFrame shot={coverShots(project)[0]} slug={project.slug} useCover />
            </Reveal>
            <Reveal delay={0.1}>
              <ProjectInfo project={project} />
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  )
}
