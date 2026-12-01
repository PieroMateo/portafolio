import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { House, Layers, LayoutGrid, Mail, Menu, Route, User, X } from 'lucide-react'
import { navLinks, profile } from '../../data/profile'
import { scrollToSection, scrollToTop } from '../../lib/scroll'
import useActiveSection from '../../hooks/useActiveSection'

/*
 * Menú mínimo: arriba solo quedan el logo y un botón. Al pulsarlo se despliega la cápsula de
 * íconos (hacia la izquierda en escritorio, hacia abajo en móvil) y la sección que se está
 * viendo aparece expandida con su nombre. Se cierra al elegir una sección, con Escape o al
 * hacer clic fuera. Cada pieza lleva su propio fondo oscuro para leerse también sobre las
 * secciones claras.
 */
const ICONS = { intro: House, 'sobre-mi': User, trayectoria: Route, stack: Layers, proyectos: LayoutGrid, contacto: Mail }
const SECTION_IDS = navLinks.map(({ id }) => id)

// Fondo compartido por la cápsula, el logo y el botón
const chip = 'border border-line bg-shade/85 backdrop-blur-md'
const ease = [0.2, 0.8, 0.2, 1]

export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isHome = pathname === '/'
  const active = useActiveSection(SECTION_IDS, isHome)
  const [open, setOpen] = useState(false)
  const menu = useRef(null)

  useEffect(() => setOpen(false), [pathname])

  // Se cierra con Escape o al hacer clic fuera del menú
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    const onPointer = (event) => !menu.current?.contains(event.target) && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  // Entrada (clase nav-in de index.css): el logo y el botón bajan después de que aparece el nombre del hero
  const enter = (order) => ({ animationDelay: `${(isHome ? 1.1 : 0) + order * 0.08}s` })

  const goTo = (event, id) => {
    event.preventDefault()
    setOpen(false)
    if (!isHome) navigate(id === 'intro' ? '/' : `/#${id}`)
    else if (id === 'intro') scrollToTop(false)
    else scrollToSection(id)
  }

  const goHome = (event) => {
    if (!isHome) return
    event.preventDefault()
    scrollToTop(false)
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between px-5 pt-4 text-paper md:px-10 md:pt-5">
      <Link
        to="/"
        onClick={goHome}
        style={enter(0)}
        className={`nav-in pointer-events-auto grid h-12 place-items-center rounded-full px-4 font-display text-xl font-extrabold tracking-tightest ${chip}`}
      >
        {profile.brand}
        <span className="sr-only">, inicio</span>
      </Link>

      <nav
        ref={menu}
        aria-label="Principal"
        className="pointer-events-auto flex flex-col items-end gap-2 md:flex-row-reverse md:items-center"
      >
        <button
          type="button"
          style={enter(1)}
          aria-expanded={open}
          aria-controls="menu-secciones"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((value) => !value)}
          className={`nav-in grid size-12 place-items-center rounded-full transition-colors duration-300 hover:bg-paper hover:text-ink ${chip}`}
        >
          {open ? <X size={20} strokeWidth={1.8} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.8} aria-hidden="true" />}
        </button>

        <AnimatePresence>
          {open && (
            <motion.ul
              id="menu-secciones"
              initial={{ opacity: 0, x: 16, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 16, scale: 0.96 }}
              transition={{ duration: 0.35, ease }}
              className={`flex origin-right items-center gap-0.5 rounded-full p-1.5 ${chip}`}
            >
              {navLinks.map(({ id, label, desktopOnly }, index) => {
                const Icon = ICONS[id]
                const isActive = isHome && active === id
                return (
                  <motion.li
                    key={id}
                    layout
                    // Los íconos aparecen uno tras otro, desde el botón hacia afuera
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, ease, delay: 0.04 * (navLinks.length - index) }}
                    className={`group relative ${desktopOnly ? 'hidden md:block' : ''}`}
                  >
                    <a
                      href={id === 'intro' ? '/' : `/#${id}`}
                      onClick={(event) => goTo(event, id)}
                      aria-label={label}
                      aria-current={isActive ? 'location' : undefined}
                      className={`relative flex h-10 items-center rounded-full transition-colors duration-300 ${
                        isActive ? 'gap-2 pr-4 pl-3 text-ink' : 'px-3 text-paper/70 hover:text-paper'
                      }`}
                    >
                      {isActive && <span className="absolute inset-0 rounded-full bg-paper" />}
                      <Icon size={18} strokeWidth={1.8} aria-hidden="true" className="relative" />
                      {isActive && (
                        <span aria-hidden="true" className="relative text-sm font-medium whitespace-nowrap">
                          {label}
                        </span>
                      )}
                    </a>

                    {/* Nombre al pasar el mouse por un ícono inactivo (solo escritorio) */}
                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute top-full left-1/2 mt-3 hidden -translate-x-1/2 rounded-full px-3 py-1 text-xs whitespace-nowrap text-paper md:group-hover:block ${chip}`}
                      >
                        {label}
                      </span>
                    )}
                  </motion.li>
                )
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
