import { ArrowUpRight } from 'lucide-react'
import Button from '../ui/Button'
import Chip from '../ui/Chip'

// Número, nombre, descripción y enlaces de un proyecto. Se usa en la escena y en la lista móvil.
export default function ProjectInfo({ project, headingLevel: Heading = 'h3' }) {
  return (
    <div>
      <p className="flex items-baseline gap-4">
        <span className="text-outline-paper font-display text-[clamp(3.25rem,6vw,4.5rem)] leading-none font-extrabold tracking-tightest">
          {project.number}
        </span>
        <span className="text-sm text-muted">{project.type}</span>
      </p>

      <Heading className="mt-5 font-display text-[clamp(2rem,2.8vw,2.75rem)] leading-[0.95] font-extrabold tracking-tightest">
        {project.name}
      </Heading>

      <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted">{project.summary}</p>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologías del proyecto">
        {project.stack.map((item) => (
          <li key={item}>
            <Chip>{item}</Chip>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button to={`/proyectos/${project.slug}`}>Ver caso completo</Button>
        {project.repo && (
          <Button variant="secondary" href={project.repo} icon={ArrowUpRight}>
            Código en GitHub
          </Button>
        )}
      </div>
    </div>
  )
}
