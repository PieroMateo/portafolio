import { useId } from 'react'

/*
 * Transición de tinta: manchas oscuras que entran desde los bordes y cubren la pantalla.
 * Las formas son círculos simples; el borde orgánico y humeante sale de un filtro SVG
 * (ruido fractal + desplazamiento). Una segunda capa difusa y semitransparente hace de humo.
 * Solo dibuja; la animación la controla la escena que la contiene (Intro.jsx la hace cubrir,
 * TimelineScene la hace disiparse), atada al scroll.
 */

// Manchas en coordenadas del viewBox (1600 × 900): de dónde salen y hasta qué radio crecen
export const INK_BLOBS = [
  { cx: -80, cy: 980, r: 1150, delay: 0 },
  { cx: 1700, cy: 640, r: 950, delay: 0.12 },
  { cx: 820, cy: 1180, r: 1000, delay: 0.25 },
  { cx: 1520, cy: -140, r: 760, delay: 0.4 },
  { cx: 160, cy: -100, r: 680, delay: 0.5 },
]

function Blobs({ name }) {
  return INK_BLOBS.map((blob, i) => <circle key={i} data-ink={name} data-index={i} cx={blob.cx} cy={blob.cy} r="0" />)
}

export default function InkTransition({ className = '' }) {
  // Ids únicos: puede haber dos capas de tinta en la página (la que cubre y la que revela)
  const id = useId().replace(/:/g, '')
  const edge = `ink-edge-${id}`
  const smoke = `ink-smoke-${id}`

  // Se dibuja a la mitad de resolución y se escala al doble: los filtros de ruido se calculan
  // píxel a píxel en cada cuadro, y así cuestan cerca de la cuarta parte. Al ser humo difuso, no se nota.
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute top-0 left-0 h-1/2 w-1/2 origin-top-left scale-200"
    >
      <defs>
        {/* Borde de la tinta: el ruido deforma el contorno de los círculos (2 octavas: suficiente y más liviano) */}
        <filter id={edge} x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence data-ink="noise" type="fractalNoise" baseFrequency="0.009 0.014" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap data-ink="displace" in="SourceGraphic" in2="noise" scale="180" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {/* Humo: el mismo ruido, más desplazamiento y desenfoque */}
        <filter id={smoke} x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.01" numOctaves="2" seed="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="260" xChannelSelector="R" yChannelSelector="G" result="moved" />
          <feGaussianBlur in="moved" stdDeviation="22" />
        </filter>
      </defs>

      <g filter={`url(#${smoke})`} opacity="0.55" className="fill-ink">
        <Blobs name="smoke" />
      </g>
      <g filter={`url(#${edge})`} className="fill-ink">
        <Blobs name="blob" />
      </g>
      {/* Al final se asegura el negro sólido, sin huecos del filtro en las esquinas */}
      <rect data-ink="solid" width="1600" height="900" className="fill-ink" opacity="0" />
    </svg>
    </div>
  )
}
