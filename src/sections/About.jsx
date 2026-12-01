import { profile } from '../data/profile'
import Counter from '../components/ui/Counter'

/*
 * Capa "Sobre mí". En desktop se superpone a la escena fijada de Intro.jsx
 * (la foto B/N es la del Hero, que se queda a la izquierda); en móvil es una sección normal con su propia foto.
 */
export default function About() {
  const words = profile.aboutText.split(' ')

  return (
    <section
      id="sobre-mi"
      aria-labelledby="about-title"
      data-surface="light"
      className="relative bg-paper px-5 py-24 text-ink md:px-10 cinematic:pointer-events-none cinematic:absolute cinematic:inset-0 cinematic:z-30 cinematic:flex cinematic:items-center cinematic:bg-transparent cinematic:py-0"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-[5fr_7fr] md:items-center cinematic:block cinematic:w-full cinematic:pl-[46vw]">
        <img
          src={profile.photos.bw.src}
          alt={profile.photos.bw.alt}
          width="762"
          height="1231"
          loading="lazy"
          className="mx-auto w-[min(80vw,420px)] cinematic:hidden"
        />

        <div data-anim="about-content" className="max-w-2xl cinematic:pointer-events-auto">
          <h2
            id="about-title"
            data-anim="about-item"
            className="mt-4 font-display text-[clamp(5rem,11vw,9.5rem)] leading-[0.85] font-extrabold tracking-tightest"
          >
            <span className="sr-only">Sobre mí: </span>
            {profile.aboutWord}
          </h2>

          {/* Cada palabra es un span para revelarla con el scroll */}
          <p className="mt-6 max-w-[34ch] text-[clamp(1.25rem,1.9vw,1.75rem)] leading-snug font-medium">
            {words.map((word, index) => (
              <span key={index} data-anim="word">
                {word}{' '}
              </span>
            ))}
          </p>

          <dl data-anim="about-item" className="mt-8 grid grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)_minmax(0,1.7fr)] gap-3 border-t sm:gap-4 border-ink/15 pt-6">
            {profile.aboutFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-ink/70">{fact.label}</dt>
                <dd className="mt-2 font-display text-[clamp(1rem,1.8vw,1.75rem)] leading-tight font-extrabold tracking-tight">
                  {fact.count ? <Counter value={fact.count} /> : fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
