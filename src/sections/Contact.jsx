import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react'
import { profile } from '../data/profile'
import Reveal from '../components/ui/Reveal'
import ContactForm from '../components/contact/ContactForm'
import DotGlobe from '../components/contact/DotGlobe'

const links = [
  { label: 'GitHub', href: profile.github, icon: ArrowUpRight },
  { label: 'LinkedIn', href: profile.linkedin, icon: ArrowUpRight },
  { label: 'Descargar CV', href: profile.cv, icon: Download, download: true },
]

/*
 * Escena 5: contacto en dos mitades. A la izquierda la conversación (titular, formulario y el correo
 * como alternativa); a la derecha, dónde estoy: un globo de puntos con un marcador en Lima y,
 * debajo, los enlaces. En móvil se apilan.
 */
export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contacto" aria-labelledby="contact-title" className="bg-ink px-5 pt-28 pb-20 md:px-10 md:pt-36 lg:flex lg:min-h-svh lg:items-center lg:pt-24 lg:pb-12">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        <Reveal>
          <h2 id="contact-title" className="font-display text-[clamp(3rem,min(5.5vw,11svh),6rem)] leading-[0.9] font-extrabold tracking-tightest">
            ¿Hablamos?
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{profile.contactText}</p>

          {/* El correo directo va en la fila del botón, para quien prefiera no usar el formulario */}
          <ContactForm
            extra={
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
                <span>O escríbeme a</span>
                <a href={`mailto:${profile.email}`} className="font-medium text-paper hover:underline hover:underline-offset-4">
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs font-medium text-soft transition-colors hover:border-paper hover:text-paper active:opacity-80"
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  <span aria-live="polite">{copied ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>
            }
          />
        </Reveal>

        <div className="flex flex-col items-center">
          <DotGlobe className="aspect-square w-full max-w-[min(560px,80vw,62svh)]" />

          <ul className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {links.map(({ label, href, icon: Icon, download }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(download ? { download: true } : { target: '_blank', rel: 'noreferrer' })}
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-soft transition-colors hover:text-paper"
                >
                  {label}
                  <Icon size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
