import { Download, LayoutGrid } from 'lucide-react'
import { profile } from '../data/profile'
import { scrollToSection } from '../lib/scroll'
import ExpandAction from '../components/ui/ExpandAction'

/*
 * Capa "Intro" de la escena inicial. En desktop la foto a color ocupa el centro izquierdo y se difumina
 * hacia la derecha; el nombre empieza encima de ese borde difuminado, así foto y nombre se funden.
 * Con el scroll (Intro.jsx) la foto pasa a blanco y negro y se queda para "Sobre mí".
 * En móvil se apilan: la foto arriba (difuminada hacia abajo) y el texto debajo.
 * Los atributos data-anim son los ganchos que usa la timeline de Intro.jsx.
 */
const mix = (color, amount) => `color-mix(in srgb, var(--color-${color}) ${amount}%, transparent)`

export default function Hero() {
  const [first, last] = profile.heroName

  return (
    <section
      id="intro"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col px-5 pt-24 pb-6 md:px-10 lg:block lg:p-0"
    >
      {/* Halo gris detrás de la foto: le da volumen sin salir de la paleta */}
      <div
        data-anim="hero-fade"
        aria-hidden="true"
        className="pointer-events-none absolute -top-[8%] -left-[20%] h-[75%] w-[110%] blur-3xl lg:top-[10%] lg:left-[calc(50%_-_7vw_-_48svh)] lg:h-full lg:w-[52vw]"
        style={{ background: `radial-gradient(closest-side, ${mix('paper', 20)}, ${mix('paper', 7)} 55%, transparent)` }}
      />

      {/* Foto: se difumina hacia abajo en móvil, y hacia la derecha y abajo en desktop.
          La versión B/N va encima, invisible, y aparece con el scroll */}
      <div
        data-anim="portrait"
        className="relative z-20 mx-auto aspect-[762/1231] h-[min(52svh,540px)] max-w-[80vw] [mask-image:linear-gradient(to_bottom,var(--color-ink)_75%,transparent)] lg:absolute lg:bottom-0 lg:left-[calc(50%_-_7vw_-_38.5svh)] lg:mx-0 lg:h-[90svh] lg:max-w-none lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(to_right,var(--color-ink)_55%,transparent_92%),linear-gradient(to_bottom,var(--color-ink)_80%,transparent)]"
      >
        <img
          src={profile.photos.color.src}
          alt={profile.photos.color.alt}
          width="762"
          height="1231"
          fetchPriority="high"
          className="size-full object-contain object-bottom"
        />
        <img
          data-anim="photo-bw"
          src={profile.photos.bw.src}
          alt=""
          width="762"
          height="1231"
          aria-hidden="true"
          className="absolute inset-0 size-full object-contain object-bottom opacity-0"
        />
      </div>

      {/* Nombre, rol, frase y acciones: el nombre cruza el borde difuminado de la foto */}
      <div className="relative z-30 mt-4 lg:absolute lg:top-1/2 lg:left-[calc(50%_-_1vw)] lg:mt-0 lg:-translate-y-1/2">
        <h1
          id="hero-title"
          data-anim="name"
          className="origin-left font-display text-[clamp(3.5rem,min(11.5vw,21svh),13rem)] leading-[0.85] font-extrabold tracking-tightest uppercase"
        >
          <span className="sr-only">{profile.fullName}, desarrollador full stack</span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.04em]">
            <span data-anim="name-line" className="block">
              {first}
            </span>
          </span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.04em]">
            <span data-anim="name-line" className="text-outline-paper block">
              {last}
            </span>
          </span>
        </h1>

        {/* data-anim="hero-fade": se desvanece con el scroll; data-anim="hero-ui": entrada al cargar */}
        <div data-anim="hero-fade">
          <div data-anim="hero-ui" className="mt-6 max-w-md lg:mt-7">
            <p className="text-lg font-bold">{profile.tagline}</p>
            <p className="mt-2 text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-soft">{profile.heroText}</p>
          </div>

          <div data-anim="hero-ui" className="mt-6 flex flex-wrap gap-3">
            <ExpandAction icon={LayoutGrid} primary onClick={() => scrollToSection('proyectos')}>
              Ver proyectos
            </ExpandAction>
            <ExpandAction icon={Download} href={profile.cv} download>
              Descargar CV
            </ExpandAction>
          </div>
        </div>
      </div>

      {/* Qué busco, en una sola línea discreta */}
      <div data-anim="hero-fade" className="relative z-30 mt-auto pt-8 lg:absolute lg:right-10 lg:bottom-7 lg:pt-0">
        <p data-anim="hero-ui" className="text-sm text-soft">
          {profile.availability}
        </p>
      </div>
    </section>
  )
}
