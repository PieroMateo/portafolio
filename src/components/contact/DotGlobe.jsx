import { useEffect, useRef } from 'react'

/*
 * Globo de puntos que gira despacio con un marcador sobre Lima.
 * Los continentes son polígonos simplificados (longitud, latitud): a la resolución de los
 * puntos no hace falta más detalle y así no se descarga ningún mapa.
 * Se dibuja en canvas; se pausa fuera de pantalla y queda quieto, mirando a Lima,
 * con movimiento reducido. La tarjeta del marcador es HTML y sigue al punto.
 */
const LAND = [
  // Sudamérica
  [[-81, -5], [-80, 1], [-77, 8], [-72, 12], [-62, 11], [-51, 4], [-35, -5], [-39, -13], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-65, -42], [-68, -52], [-74, -52], [-73, -40], [-71, -30], [-70, -18], [-76, -14]],
  // Norteamérica y Centroamérica
  [[-168, 66], [-160, 71], [-140, 70], [-120, 72], [-95, 72], [-80, 73], [-62, 67], [-55, 52], [-66, 45], [-70, 42], [-76, 35], [-81, 31], [-80, 25], [-83, 29], [-90, 29], [-97, 26], [-97, 21], [-92, 18], [-88, 21], [-87, 16], [-83, 10], [-79, 8], [-83, 8], [-92, 14], [-105, 20], [-110, 24], [-117, 32], [-124, 40], [-124, 48], [-133, 56], [-150, 60], [-165, 60]],
  // Groenlandia
  [[-55, 60], [-45, 60], [-20, 70], [-20, 82], [-60, 82], [-73, 77]],
  // Gran Bretaña
  [[-6, 50], [2, 51], [-2, 56], [-5, 58]],
  // Europa
  [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [2, 51], [8, 54], [10, 57], [5, 61], [12, 66], [20, 70], [30, 71], [40, 67], [45, 60], [40, 48], [28, 41], [22, 37], [15, 38], [12, 44], [8, 44], [3, 42], [-2, 37]],
  // África
  [[-17, 21], [-16, 28], [-10, 34], [-2, 36], [10, 37], [20, 32], [32, 31], [35, 28], [43, 12], [51, 12], [42, -2], [40, -15], [35, -24], [32, -29], [20, -35], [17, -29], [12, -17], [13, -5], [9, 4], [-3, 5], [-8, 4], [-13, 8], [-17, 14]],
  // Madagascar
  [[44, -25], [47, -25], [50, -15], [48, -12]],
  // Asia
  [[28, 41], [36, 36], [35, 30], [43, 13], [52, 16], [57, 22], [60, 25], [67, 24], [72, 20], [77, 8], [80, 15], [88, 22], [92, 22], [98, 16], [100, 6], [104, 1], [106, 10], [109, 13], [107, 21], [118, 24], [122, 31], [121, 40], [127, 38], [129, 35], [130, 43], [141, 46], [142, 53], [136, 54], [140, 60], [155, 59], [163, 62], [175, 65], [180, 67], [180, 70], [140, 73], [110, 77], [80, 73], [60, 70], [45, 68], [40, 67], [45, 60], [40, 48]],
  // Japón
  [[130, 31], [135, 34], [140, 36], [142, 40], [141, 45], [139, 41], [136, 37], [132, 35]],
  // Indonesia y Nueva Guinea (simplificadas)
  [[95, 5], [106, -6], [115, -8], [125, -9], [141, -9], [150, -10], [145, -4], [131, -1], [119, 1], [109, 2], [100, 2]],
  // Australia
  [[114, -22], [114, -34], [118, -35], [123, -34], [131, -31], [138, -35], [141, -38], [146, -39], [150, -37], [153, -28], [153, -25], [146, -19], [142, -11], [136, -12], [130, -12], [123, -17]],
]

const LIMA = { lon: -77.04, lat: -12.05 }
const RAD = Math.PI / 180
const TILT = 0.32 // inclinación del eje hacia el visitante

function inside([x, y], polygon) {
  let hit = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i]
    const [xj, yj] = polygon[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit
  }
  return hit
}

// Puntos de tierra repartidos de forma pareja sobre la esfera
const DOTS = (() => {
  const dots = []
  for (let lat = -58; lat <= 80; lat += 2.4) {
    const count = Math.round(150 * Math.cos(lat * RAD))
    for (let k = 0; k < count; k++) {
      const lon = -180 + (k / count) * 360
      if (LAND.some((polygon) => inside([lon, lat], polygon))) dots.push([lat * RAD, lon * RAD])
    }
  }
  return dots
})()

export default function DotGlobe({ className = '' }) {
  const canvas = useRef(null)
  const card = useRef(null)

  useEffect(() => {
    const element = canvas.current
    const context = element.getContext('2d')
    const styles = getComputedStyle(document.documentElement)
    // Color del token en canales RGB. Se pinta un píxel y se lee: así sirve con cualquier formato
    // (#eee, #eeeeee, rgb(), color-mix…). En producción el CSS minificado acorta #eeeeee a #eee.
    const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
    probe.fillStyle = '#eeeeee'
    probe.fillStyle = styles.getPropertyValue('--color-paper').trim() || '#eeeeee'
    probe.fillRect(0, 0, 1, 1)
    const [r, g, b] = probe.getImageData(0, 0, 1, 1).data
    const paper = `rgb(${r}, ${g}, ${b})`
    const tint = (alpha) => `rgba(${r}, ${g}, ${b}, ${alpha})`
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Empieza con Lima al frente, un poco a la izquierda del centro
    let rotation = -LIMA.lon * RAD - 0.35
    let width = 0
    let height = 0
    let radius = 0
    let frame = 0
    let visible = true

    const resize = () => {
      const ratio = window.devicePixelRatio || 1
      width = element.clientWidth
      height = element.clientHeight
      element.width = width * ratio
      element.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      radius = Math.min(width, height) * 0.44
    }

    const project = (lat, lon) => {
      const t = lon + rotation
      const x = Math.cos(lat) * Math.sin(t)
      const y = Math.sin(lat)
      const z = Math.cos(lat) * Math.cos(t)
      const y2 = y * Math.cos(TILT) - z * Math.sin(TILT)
      const z2 = y * Math.sin(TILT) + z * Math.cos(TILT)
      return [width / 2 + x * radius, height / 2 - y2 * radius, z2]
    }

    const draw = (time) => {
      context.clearRect(0, 0, width, height)

      // Volumen: la esfera apenas iluminada desde arriba a la izquierda
      const shade = context.createRadialGradient(width / 2 - radius * 0.35, height / 2 - radius * 0.4, radius * 0.1, width / 2, height / 2, radius)
      shade.addColorStop(0, tint(0.09))
      shade.addColorStop(1, tint(0.02))
      context.fillStyle = shade
      context.beginPath()
      context.arc(width / 2, height / 2, radius, 0, Math.PI * 2)
      context.fill()
      context.strokeStyle = tint(0.12)
      context.lineWidth = 1
      context.stroke()

      // Tierra: los puntos del frente brillan más que los del borde
      context.fillStyle = paper
      for (const [lat, lon] of DOTS) {
        const [x, y, z] = project(lat, lon)
        if (z <= 0.02) continue
        context.globalAlpha = 0.18 + z * 0.62
        const size = 0.9 + z * 0.9
        context.fillRect(x - size / 2, y - size / 2, size, size)
      }
      context.globalAlpha = 1

      // Marcador sobre Lima, con un anillo que late
      const [lx, ly, lz] = project(LIMA.lat * RAD, LIMA.lon * RAD)
      if (lz > 0) {
        const pulse = reduced ? 0 : (time / 1600) % 1
        context.strokeStyle = paper
        context.globalAlpha = (1 - pulse) * 0.6 * lz
        context.beginPath()
        context.arc(lx, ly, 6 + pulse * 16, 0, Math.PI * 2)
        context.stroke()
        context.globalAlpha = lz
        context.beginPath()
        context.arc(lx, ly, 4.5, 0, Math.PI * 2)
        context.fill()
        context.globalAlpha = 1
      }
      if (card.current) {
        card.current.style.transform = `translate(${lx + 16}px, ${ly - 22}px)`
        card.current.style.opacity = String(Math.max(0, Math.min(1, lz * 3)))
      }

      if (!reduced) rotation += 0.0012
      if (!reduced && visible) frame = requestAnimationFrame(draw)
    }

    resize()
    draw(0)

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (visible && !reduced) frame = requestAnimationFrame(draw)
    })
    observer.observe(element)
    const onResize = () => {
      resize()
      draw(performance.now())
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <div className={`relative ${className}`}>
      <canvas ref={canvas} aria-hidden="true" className="size-full" />
      <div
        ref={card}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 rounded-xl border border-line bg-shade/90 px-3.5 py-2.5 backdrop-blur-sm"
      >
        <p className="text-sm font-bold text-paper">Piero Mateo</p>
        <p className="text-xs text-muted">Lima, Perú</p>
      </div>
    </div>
  )
}
