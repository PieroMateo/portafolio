import { useId } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Download } from 'lucide-react'

/*
 * Marcas de un capítulo de la trayectoria: proyectos, certificaciones o eventos.
 * - `to`: enlace interno (el caso completo de un proyecto)
 * - `href`: archivo o enlace externo (un certificado, el CV con `download`)
 * - `hint`: un dato sin enlace cuyo detalle aparece al pasar el mouse o con el teclado
 */
export default function TimelineMarks({ marks, tone = 'dark' }) {
  const baseId = useId()
  if (!marks?.length) return null

  const color = tone === 'light' ? 'text-ink decoration-ink/35' : 'text-paper decoration-paper/35'
  const link = `inline-flex items-center gap-1 font-medium underline decoration-1 underline-offset-4 transition-colors hover:decoration-current ${color}`

  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Relacionado">
      {marks.map((mark, index) => {
        if (mark.to) {
          return (
            <li key={mark.label}>
              <Link to={mark.to} className={link}>
                {mark.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </li>
          )
        }

        if (mark.href) {
          const Icon = mark.download ? Download : ArrowUpRight
          return (
            <li key={mark.label}>
              <a
                href={mark.href}
                className={link}
                {...(mark.download ? { download: true } : { target: '_blank', rel: 'noreferrer' })}
              >
                {mark.label}
                <Icon size={14} aria-hidden="true" />
              </a>
            </li>
          )
        }

        // El globo no ocupa espacio hasta mostrarse (display: none), así no ensancha la página en móvil
        const hintId = `${baseId}-${index}`
        return (
          <li key={mark.label} className="group relative">
            <span
              tabIndex={0}
              aria-describedby={hintId}
              className={`cursor-help underline decoration-dotted decoration-1 underline-offset-4 ${
                tone === 'light' ? 'text-ink/70' : 'text-muted'
              }`}
            >
              {mark.label}
            </span>
            <span
              id={hintId}
              role="tooltip"
              className="pointer-events-none absolute bottom-full left-0 z-20 mb-2 hidden w-max max-w-[min(22rem,calc(100vw-3rem))] rounded-lg border border-line bg-surface px-3 py-2 text-sm text-paper group-focus-within:block group-hover:block"
            >
              {mark.hint.map((line) => (
                <span key={line} className="block py-0.5">
                  {line}
                </span>
              ))}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
