import useMediaQuery from '../hooks/useMediaQuery'
import { MEDIA } from '../lib/gsap'
import TimelineScene from '../components/timeline/TimelineScene'
import TimelineList from '../components/timeline/TimelineList'

// Trayectoria: escena cinematográfica en desktop con animaciones; lista simple en móvil o con movimiento reducido.
export default function Timeline() {
  const cinematic = useMediaQuery(MEDIA.cinematic)

  return cinematic ? <TimelineScene /> : <TimelineList />
}
