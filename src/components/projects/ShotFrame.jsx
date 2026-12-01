import { Link } from 'react-router-dom'
import BrowserFrame from '../ui/BrowserFrame'

/*
 * Captura dentro del marco de ventana, enlazada al caso completo.
 * Por defecto se recorta a 16:9; con `natural` se muestra entera, en su proporción real.
 * Con `useCover` muestra el recorte enfocado (`shot.cover`) si existe: en tarjetas pequeñas
 * la captura completa deja la interfaz demasiado chica para leerse.
 * Una captura reservada (sin `src`) se dibuja como un espacio vacío con su descripción.
 */
export default function ShotFrame({ shot, slug, natural = false, useCover = false, className = '', imageProps = {}, ...props }) {
  const src = (useCover && shot.cover) || shot.src

  return (
    <Link to={`/proyectos/${slug}`} data-cursor="view" className={`block ${className}`} {...props}>
      <BrowserFrame url={shot.url} className="h-full">
        {src ? (
          <div className={natural ? 'bg-ink' : 'aspect-video overflow-hidden'}>
            <img
              src={src}
              alt={shot.alt}
              loading="lazy"
              decoding="async"
              className={natural ? 'block h-auto w-full' : 'size-full object-cover object-top'}
              {...imageProps}
            />
          </div>
        ) : (
          <div className="flex aspect-video flex-col items-center justify-center gap-2 bg-ink px-6 text-center">
            <span className="text-sm font-medium text-soft">Captura en preparación</span>
            <span className="text-sm text-muted">{shot.caption}</span>
          </div>
        )}
      </BrowserFrame>
    </Link>
  )
}
