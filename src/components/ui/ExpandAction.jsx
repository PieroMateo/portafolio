import { forwardRef } from 'react'
import { Link } from 'react-router-dom'

/*
 * Botón circular con ícono que al pasar el mouse o enfocarlo con teclado se despliega y muestra
 * su texto (el mismo lenguaje que el menú). En pantallas táctiles, sin hover, va desplegado.
 * El texto siempre está en el DOM, así los lectores de pantalla lo leen aunque esté plegado.
 *
 * Según las props es un enlace interno (`to`), un enlace o archivo (`href`), o un botón.
 * Con `as="span"` es un elemento enfocable sin acción (por ejemplo, para mostrar un globo de detalle).
 * - tone: 'dark' (sobre fondo oscuro) o 'light' (sobre fondo claro)
 * - primary: relleno claro, para la acción principal
 * - size: 'md' (48 px, hero) o 'sm' (40 px, listas)
 */
const SIZES = {
  md: { box: 'min-h-12 px-[13px]', icon: 20 },
  sm: { box: 'min-h-10 px-[10px]', icon: 18 },
}

const LOOKS = {
  primary: 'border-paper bg-paper text-ink hover:bg-white',
  dark: 'border-line bg-shade/60 text-paper backdrop-blur-sm hover:border-paper',
  light: 'border-ink/20 bg-paper text-ink hover:border-ink',
}

const ExpandAction = forwardRef(function ExpandAction(
  { icon: Icon, to, href, as, tone = 'dark', primary = false, size = 'md', className = '', children, ...props },
  ref,
) {
  const look = primary ? LOOKS.primary : LOOKS[tone]
  const { box, icon } = SIZES[size]
  // En táctil va desplegado: si el texto es largo pasa a otra línea y el botón crece en alto
  const classes = `group inline-flex items-center rounded-full border [@media(hover:none)]:rounded-3xl [@media(hover:none)]:py-1.5 text-sm font-medium transition-colors duration-300 active:opacity-80 ${box} ${look} ${className}`

  const content = (
    <>
      <Icon size={icon} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
      <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] [@media(hover:none)]:grid-cols-[1fr]">
        <span className="overflow-hidden whitespace-nowrap [@media(hover:none)]:whitespace-normal">
          <span className="block pr-2 pl-2.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
            {children}
          </span>
        </span>
      </span>
    </>
  )

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }
  if (as === 'span') {
    return (
      <span ref={ref} tabIndex={0} className={`cursor-help ${classes}`} {...props}>
        {content}
      </span>
    )
  }
  return (
    <button ref={ref} type="button" className={classes} {...props}>
      {content}
    </button>
  )
})

export default ExpandAction
