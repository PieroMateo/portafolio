import { useState } from 'react'
import { Check, Copy, Download } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
// Simple Icons retiró el logo de LinkedIn por pedido de la marca: se usa el de Font Awesome
import { FaLinkedinIn } from 'react-icons/fa6'
import { profile } from '../data/profile'
import Reveal from '../components/ui/Reveal'
import ExpandAction from '../components/ui/ExpandAction'
import ContactForm from '../components/contact/ContactForm'
import DotGlobe from '../components/contact/DotGlobe'

// Los logos son rellenos: se les pasa solo el tamaño (un trazo los engrosaría)
const brand = (Logo) =>
  function BrandIcon({ size, className }) {
    return <Logo size={size - 2} aria-hidden="true" className={className} />
  }

const links = [
  { label: 'GitHub', href: profile.github, icon: brand(SiGithub) },
  { label: 'LinkedIn', href: profile.linkedin, icon: brand(FaLinkedinIn) },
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

          <ul className="mt-4 flex flex-wrap justify-center gap-3">
            {links.map(({ label, href, icon, download }) => (
              <li key={label}>
                <ExpandAction
                  icon={icon}
                  href={href}
                  {...(download ? { download: true } : { target: '_blank', rel: 'noreferrer' })}
                >
                  {label}
                </ExpandAction>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
