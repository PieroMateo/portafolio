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

/*
 * Snap de las escenas fijadas: al soltar el scroll se acomoda en la fase más cercana.
 * - 'labels' (no 'labelsDirectional'): un poco de scroll no salta a la fase siguiente;
 *   si no pasaste la mitad del tramo, vuelve a la actual.
 * - inertia: false: la velocidad del gesto no lo lanza más allá de donde soltaste.
 * - delay: espera a que el scroll se calme antes de acomodar, así no "pelea" con la mano.
 */
export const sceneSnap = (snapTo = 'labels') => ({
  snapTo,
  inertia: false,
  delay: 0.3,
  duration: { min: 0.35, max: 0.9 },
  ease: 'power2.inOut',
})

/*
 * Modo liviano: en equipos modestos (4 núcleos o menos, 4 GB de memoria o menos, o ahorro de datos)
 * las escenas quitan los adornos que más cuestan (polvo, rocas en movimiento, parallax del mouse).
 * El contenido y las transiciones principales no cambian.
 */
export const LITE =
  typeof navigator !== 'undefined' &&
  ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 || navigator.connection?.saveData === true)

/*
 * Animaciones en bucle (polvo, aros que giran, rocas que flotan): solo corren mientras su sección
 * está en pantalla. Así no consumen recursos el resto del tiempo, en toda la página.
 */
export function playWhileVisible(trigger, tweens) {
  const list = tweens.filter(Boolean)
  list.forEach((tween) => tween.pause())
  return ScrollTrigger.create({
    trigger,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => list.forEach((tween) => (self.isActive ? tween.resume() : tween.pause())),
  })
}
