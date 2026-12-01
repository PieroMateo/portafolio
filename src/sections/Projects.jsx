import useMediaQuery from '../hooks/useMediaQuery'
import { MEDIA } from '../lib/gsap'
import ProjectsKnob from '../components/projects/ProjectsKnob'
import ProjectsList from '../components/projects/ProjectsList'

// La escena fijada solo tiene sentido en desktop con animaciones; si no, una lista simple.
export default function Projects() {
  const cinematic = useMediaQuery(MEDIA.cinematic)

  return cinematic ? <ProjectsKnob /> : <ProjectsList />
}
