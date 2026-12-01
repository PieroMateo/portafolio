import { memo } from 'react'

// Geometría en unidades del viewBox (1000 × 1000, centro en 500,500).
// El aro metálico ocupa del radio 360 (RING_INNER) al 500.
const C = 500
export const RING_INNER = 360

const point = (radius, angle) => `${C + radius * Math.cos(angle)} ${C + radius * Math.sin(angle)}`

const radialLines = (count, inner, outer, filter = () => true) =>
  Array.from({ length: count }, (_, i) => i)
    .filter(filter)
    .map((i) => {
      const angle = (i * 2 * Math.PI) / count
      return `M${point(inner, angle)}L${point(outer, angle)}`
    })
    .join('')

// Marcas del canto: finas cada 2° y una más larga y clara cada 20°, para que se note el giro
const bezelTicks = radialLines(180, 474, 486, (i) => i % 10 !== 0)
const bezelMajor = radialLines(18, 466, 492)
// Moleteado del borde interior del aro
const knurl = radialLines(144, RING_INNER + 6, RING_INNER + 24)

/*
 * Detalles grabados sobre el aro metálico (ver ProjectsKnob): todo esto gira con el scroll.
 * El metal en sí es un div con degradado cónico; este SVG solo agrega marcas, filos y la muesca.
 */
function KnobFace() {
  return (
    <svg viewBox="0 0 1000 1000" className="absolute inset-0 size-full" aria-hidden="true">
      <circle cx={C} cy={C} r="497" className="fill-none stroke-paper/40" strokeWidth="3" />
      <circle cx={C} cy={C} r="455" className="fill-none stroke-ink/50" strokeWidth="2" />
      <circle cx={C} cy={C} r={RING_INNER + 1} className="fill-none stroke-paper/35" strokeWidth="2" />

      <path d={bezelTicks} className="stroke-ink/45" strokeWidth="2" />
      <path d={bezelMajor} className="stroke-paper/70" strokeWidth="3" />
      <path d={knurl} className="stroke-ink/40" strokeWidth="2" />

      {/* Muesca: señala en la escala fija el proyecto activo */}
      <path d={`M${C} ${C - 492}V${C - 400}`} className="stroke-accent" strokeWidth="9" strokeLinecap="round" />
    </svg>
  )
}

export default memo(KnobFace)
