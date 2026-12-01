import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'

/*
 * Galería del caso en mosaico: la captura principal grande y las demás en tamaños distintos,
 * como un panel editorial. Al pasar el mouse cada tarjeta se inclina en 3D siguiendo el cursor
 * y un reflejo de luz la recorre. Al hacer clic se abre completa, en HD, en un visor a pantalla
 * completa que se maneja con teclado (flechas para pasar, Escape para cerrar).
 */

// Tamaños del mosaico en escritorio (4 columnas) según cuántas capturas hay: siempre cierra sin huecos
const MOSAIC = {
  1: ['lg:col-span-4 lg:row-span-2'],
  2: ['lg:col-span-2 lg:row-span-2', 'lg:col-span-2 lg:row-span-2'],
  3: ['lg:col-span-2 lg:row-span-2', 'lg:col-span-2', 'lg:col-span-2'],
  4: ['lg:col-span-2 lg:row-span-2', 'lg:col-span-2', 'lg:col-span-1', 'lg:col-span-1'],
  5: ['lg:col-span-2 lg:row-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2'],
  6: ['lg:col-span-2 lg:row-span-2', 'lg:col-span-2', 'lg:col-span-1', 'lg:col-span-1', 'lg:col-span-2', 'lg:col-span-2'],
}
const spanFor = (count, index) => (MOSAIC[count] ?? MOSAIC[6])[index] ?? 'lg:col-span-2'

// La inclinación solo con mouse y sin movimiento reducido
const canTilt = () => window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches

function Tile({ shot, index, span, onOpen }) {
  const tilt = (event) => {
    if (!canTilt()) return
    const card = event.currentTarget
    const box = card.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    const y = (event.clientY - box.top) / box.height
    card.style.setProperty('--rx', `${(0.5 - y) * 7}deg`)
    card.style.setProperty('--ry', `${(x - 0.5) * 9}deg`)
    card.style.setProperty('--x', `${x * 100}%`)
    card.style.setProperty('--y', `${y * 100}%`)
  }
  const reset = (event) => {
    event.currentTarget.style.setProperty('--rx', '0deg')
    event.currentTarget.style.setProperty('--ry', '0deg')
  }

  return (
    <motion.li
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.7, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className={`${index === 0 ? 'sm:col-span-2' : ''} ${span}`}
    >
      <button
        type="button"
        onClick={onOpen}
        onPointerMove={tilt}
        onPointerLeave={reset}
        className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-shade text-left transition-[transform,border-color] duration-300 ease-out [transform:perspective(1000px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] hover:border-edge lg:aspect-auto lg:h-full"
      >
        <img
          src={shot.cover ?? shot.src}
          alt={shot.alt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {/* Reflejo de luz que sigue al cursor */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: 'radial-gradient(circle at var(--x, 50%) var(--y, 30%), color-mix(in srgb, var(--color-paper) 18%, transparent), transparent 50%)' }}
        />
        {/* Número y nombre sobre la imagen */}
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-linear-to-t from-shade via-shade/70 to-transparent px-5 pt-14 pb-4">
          <span className="flex items-baseline gap-3 text-sm font-medium text-paper transition-transform duration-300 group-hover:-translate-y-0.5">
            <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
            {shot.caption}
          </span>
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-shade/85 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 size={15} aria-hidden="true" />
          </span>
        </span>
      </button>
    </motion.li>
  )
}
export default function ProjectGallery({ shots }) {
  const [open, setOpen] = useState(null)
  const closeButton = useRef(null)
  const lastTrigger = useRef(null)

  const close = useCallback(() => {
    setOpen(null)
    lastTrigger.current?.focus()
  }, [])
  const step = useCallback((delta) => setOpen((i) => (i + delta + shots.length) % shots.length), [shots.length])

  useEffect(() => {
    if (open === null) return undefined
    closeButton.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open, close, step])

  const shot = open !== null ? shots[open] : null

  return (
    <>
      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[clamp(170px,15vw,250px)] lg:grid-cols-[repeat(4,minmax(0,1fr))]">
        {shots.map((item, i) => (
          <Tile
            key={item.src}
            shot={item}
            index={i}
            span={spanFor(shots.length, i)}
            onOpen={(event) => {
              lastTrigger.current = event.currentTarget
              setOpen(i)
            }}
          />
        ))}
      </ul>

      <AnimatePresence>
        {shot && (
          <motion.div
            role="dialog"
            data-lenis-prevent
            aria-modal="true"
            aria-label={shot.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-shade/95 backdrop-blur-md"
            onClick={(event) => event.target === event.currentTarget && close()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-10">
              <p className="text-sm text-soft">
                <span className="font-mono text-muted">
                  {open + 1} / {shots.length}
                </span>
                <span className="ml-4">{shot.caption}</span>
              </p>
              <button
                ref={closeButton}
                type="button"
                onClick={close}
                aria-label="Cerrar"
                className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:bg-paper hover:text-ink active:opacity-80"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-5 pb-8 md:px-24" onClick={(event) => event.target === event.currentTarget && close()}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={shot.src}
                  src={shot.src}
                  alt={shot.alt}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="max-h-full max-w-full rounded-lg border border-line object-contain"
                />
              </AnimatePresence>

              {shots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Captura anterior"
                    className="absolute top-1/2 left-4 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-shade/80 transition-colors hover:bg-paper hover:text-ink active:opacity-80 md:left-8"
                  >
                    <ChevronLeft size={20} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Captura siguiente"
                    className="absolute top-1/2 right-4 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-shade/80 transition-colors hover:bg-paper hover:text-ink active:opacity-80 md:right-8"
                  >
                    <ChevronRight size={20} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
