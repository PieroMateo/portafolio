// Escala fija alrededor de la perilla: marcas, una etiqueta por proyecto y el arco de progreso.
// Usa las mismas unidades que KnobFace (perilla de 1000 × 1000), con margen para las etiquetas.
const C = 500
const PAD = 260
const rad = (deg) => (deg * Math.PI) / 180
const at = (radius, deg) => [C + radius * Math.cos(rad(deg)), C + radius * Math.sin(rad(deg))]

const ticks = Array.from({ length: 120 }, (_, i) => {
  const deg = i * 3
  const [x0, y0] = at(i % 5 === 0 ? 512 : 518, deg)
  const [x1, y1] = at(530, deg)
  return `M${x0} ${y0}L${x1} ${y1}`
}).join('')

// Triángulo pequeño en el borde interior del aro, apuntando al centro
const marker = (deg) => {
  const [tx, ty] = at(338, deg)
  const [lx, ly] = at(352, deg - 2.2)
  const [rx, ry] = at(352, deg + 2.2)
  return `M${tx} ${ty}L${lx} ${ly}L${rx} ${ry}Z`
}

// Ángulo de la escala donde queda cada proyecto (0° = derecha, sentido horario).
// Empieza arriba a la derecha para que ninguna etiqueta quede bajo el navbar.
export const SCALE_START = -50
export const scaleAngle = (index, step) => SCALE_START + index * step

// Arco de la escala que va del primer al último proyecto
const PROGRESS_RADIUS = 560
const progressArc = (span) => {
  const [sx, sy] = at(PROGRESS_RADIUS, SCALE_START)
  const [ex, ey] = at(PROGRESS_RADIUS, SCALE_START + span)
  return `M${sx} ${sy}A${PROGRESS_RADIUS} ${PROGRESS_RADIUS} 0 ${span > 180 ? 1 : 0} 1 ${ex} ${ey}`
}

export default function DialScale({ projects, active, step, progressRef }) {
  const arc = progressArc((projects.length - 1) * step)

  return (
    <svg
      viewBox={`${-PAD} ${-PAD} ${1000 + PAD * 2} ${1000 + PAD * 2}`}
      className="pointer-events-none absolute -inset-[26%] size-[152%] overflow-visible"
      aria-hidden="true"
    >
      <path d={ticks} className="stroke-line" strokeWidth="2" />
      <circle cx={C} cy={C} r="546" className="fill-none stroke-line" strokeWidth="1.5" />
      <circle cx={C} cy={C} r="574" className="fill-none stroke-line/70" strokeWidth="1.5" strokeDasharray="2 12" />

      {/* Progreso: pista tenue y arco claro que se llena desde la timeline (strokeDashoffset 1 a 0) */}
      {projects.length > 1 && (
        <>
          <path d={arc} className="fill-none stroke-line" strokeWidth="3" />
          <path
            ref={progressRef}
            d={arc}
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
            className="fill-none stroke-accent"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Indicadores fijos arriba y abajo del túnel */}
      <path d={`${marker(-90)}${marker(90)}`} className="fill-paper/70" />

      {projects.map((project, index) => {
        const deg = scaleAngle(index, step)
        const isActive = index === active
        // La etiqueta sale en horizontal hacia el lado donde está (a la derecha si queda arriba)
        const side = Math.cos(rad(deg)) < -0.01 ? -1 : 1
        const [mx, my] = at(546, deg)
        const [ex, ey] = at(600, deg)
        const lx = ex + side * 36

        return (
          <g key={project.slug} className="transition-colors duration-300">
            <circle cx={mx} cy={my} r={isActive ? 9 : 5} className={isActive ? 'fill-accent' : 'fill-edge'} />
            <path
              d={`M${mx} ${my}L${ex} ${ey}H${lx}`}
              className={`fill-none ${isActive ? 'stroke-accent' : 'stroke-line'}`}
              strokeWidth="2"
            />
            <text
              x={lx + side * 12}
              y={ey}
              dominantBaseline="middle"
              textAnchor={side === 1 ? 'start' : 'end'}
              fontSize="26"
              letterSpacing="3"
              className={`font-mono ${isActive ? 'fill-paper' : 'fill-muted'}`}
            >
              {project.number}
            </text>
          </g>
        )
      })}

    </svg>
  )
}
