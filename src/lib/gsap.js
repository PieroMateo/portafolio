import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Las mismas condiciones que la variante `cinematic:` de index.css
export const MEDIA = {
  cinematic: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  // Móvil y tablet: secciones normales con entradas suaves
  mobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
}

export { gsap, ScrollTrigger, useGSAP }
