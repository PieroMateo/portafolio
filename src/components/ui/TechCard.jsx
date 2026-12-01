import Chip from './Chip'
import TechArt from '../stack/TechArt'

// Tarjeta del carrusel de Stack en móvil y tablet: la ilustración arriba y el detalle debajo
export default function TechCard({ tech }) {
  return (
    <article className="flex h-full w-[min(82vw,360px)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <TechArt tech={tech} className="aspect-[4/3]" />

      <div className="flex flex-1 flex-col p-7 pt-6">
        {/* Nombre primero y la categoría debajo, en minúscula (no como etiqueta sobre el título) */}
        <h3 className="font-display text-3xl font-extrabold tracking-tightest">{tech.name}</h3>
        <p className="mt-1 text-sm text-muted">{tech.category}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Qué hago con ${tech.name}`}>
          {tech.skills.map((skill) => (
            <li key={skill}>
              <Chip>{skill}</Chip>
            </li>
          ))}
        </ul>

        <p className="mt-auto border-t border-line pt-5 text-sm text-muted">
          Usado en <span className="font-medium text-paper">{tech.usedIn}</span>
        </p>
      </div>
    </article>
  )
}
