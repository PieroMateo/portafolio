import { useId } from 'react'
import { Award, Download, Hourglass, LayoutGrid } from 'lucide-react'
import ExpandAction from '../ui/ExpandAction'

/*
 * Marcas de un capítulo de la trayectoria: proyectos, certificaciones o eventos.
 * Cada una es un botón circular con ícono que se despliega y muestra su nombre (ExpandAction),
 * el mismo lenguaje que el menú y las acciones del hero.
 * - `to`: enlace interno (el caso completo de un proyecto) → ícono de cuadrícula
 * - `href`: archivo o enlace externo → medalla (certificado o diploma) o descarga (`download`)
 * - `hint`: un dato sin enlace cuyo detalle aparece en un globo al pasar el mouse o con el teclado → reloj de arena
 */
export default function TimelineMarks({ marks, tone = 'dark' }) {
  const baseId = useId()
  if (!marks?.length) return null

  return (
    <ul className="flex flex-wrap gap-2.5" aria-label="Relacionado">
      {marks.map((mark, index) => {
        if (mark.to) {
          return (
            <li key={mark.label}>
              <ExpandAction icon={LayoutGrid} to={mark.to} tone={tone} size="sm">
                {mark.label}
              </ExpandAction>
            </li>
          )
        }

        if (mark.href) {
          return (
            <li key={mark.label}>
              <ExpandAction
                icon={mark.download ? Download : Award}
                href={mark.href}
                tone={tone}
                size="sm"
                {...(mark.download ? { download: true } : { target: '_blank', rel: 'noreferrer' })}
              >
                {mark.label}
              </ExpandAction>
            </li>
          )
        }

        // El globo no ocupa espacio hasta mostrarse (display: none), así no ensancha la página en móvil
        const hintId = `${baseId}-${index}`
        return (
          <li key={mark.label} className="group/hint relative">
            <ExpandAction as="span" icon={Hourglass} tone={tone} size="sm" aria-describedby={hintId}>
              {mark.label}
            </ExpandAction>
            <span
              id={hintId}
              role="tooltip"
              className="pointer-events-none absolute bottom-full left-0 z-20 mb-2 hidden w-max max-w-[min(22rem,calc(100vw-3rem))] rounded-lg border border-line bg-surface px-3 py-2 text-sm text-paper group-focus-within/hint:block group-hover/hint:block"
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
