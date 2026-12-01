import { useState } from 'react'
import { ArrowRight, Check, LoaderCircle } from 'lucide-react'
import { profile } from '../../data/profile'

/*
 * Formulario de contacto. Envía a Web3Forms, que reenvía el mensaje al correo de Piero.
 * La clave de acceso va en la variable VITE_WEB3FORMS_KEY (es pública: solo permite enviar
 * a ese correo). Sin clave, el envío abre el correo del visitante con el mensaje ya escrito.
 */
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY
const ENDPOINT = 'https://api.web3forms.com/submit'

const REASONS = [
  { value: 'Una práctica', label: 'Una práctica' },
  { value: 'Un proyecto', label: 'Un proyecto' },
  { value: 'Otra cosa', label: 'Otra cosa' },
]

const EMPTY = { reason: REASONS[0].value, name: '', email: '', message: '' }
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Escribe tu nombre.'
  if (!EMAIL.test(values.email.trim())) errors.email = 'Escribe un correo válido.'
  if (values.message.trim().length < 10) errors.message = 'Cuéntame un poco más (al menos 10 caracteres).'
  return errors
}

const field =
  'w-full border-b border-line bg-transparent py-3 text-base text-paper placeholder:text-muted/70 transition-colors duration-200 hover:border-edge focus:border-paper focus:outline-none aria-[invalid=true]:border-paper/80'

// extra: contenido que va en la fila del botón (el correo directo)
export default function ContactForm({ extra = null }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed

  const update = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const submit = async (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    const subject = `Portafolio: ${values.reason} (${values.name.trim()})`

    // Sin clave configurada: abre el correo del visitante con todo escrito
    if (!ACCESS_KEY) {
      const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject,
          from_name: 'Portafolio de Piero Mateo',
          botcheck: event.target.botcheck.checked,
          motivo: values.reason,
          nombre: values.name.trim(),
          email: values.email.trim(),
          mensaje: values.message.trim(),
        }),
      })
      const result = await response.json()
      if (!result.success) throw new Error(result.message)
      setStatus('sent')
      setValues(EMPTY)
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="mt-10 border-t border-line pt-8">
        <p className="flex items-center gap-3 text-xl font-bold">
          <Check size={22} aria-hidden="true" />
          Mensaje enviado
        </p>
        <p className="mt-2 text-muted">Gracias por escribir. Te respondo a tu correo.</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm font-medium underline underline-offset-4 hover:text-soft active:opacity-80"
        >
          Escribir otro mensaje
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="mt-8 lg:mt-7">
      <fieldset>
        <legend className="text-sm text-muted">¿Qué buscas?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {REASONS.map(({ value, label }) => (
            <label key={value} className="cursor-pointer">
              <input type="radio" name="reason" value={value} checked={values.reason === value} onChange={update} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm font-medium text-soft transition-colors duration-200 peer-checked:border-paper peer-checked:bg-paper peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-edge hover:text-paper">
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:mt-6">
        <div>
          <label htmlFor="contact-name" className="text-sm text-muted">
            Tu nombre
          </label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={update}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={field}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-2 text-sm text-paper">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-email" className="text-sm text-muted">
            Tu correo
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={field}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-2 text-sm text-paper">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="contact-message" className="text-sm text-muted">
          Mensaje
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={2}
          value={values.message}
          onChange={update}
          placeholder="Cuéntame del puesto o del proyecto"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={`${field} resize-none`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-2 text-sm text-paper">
            {errors.message}
          </p>
        )}
      </div>

      {/* Trampa para bots: los humanos no la ven */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-7">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:bg-white active:opacity-80 disabled:cursor-wait disabled:opacity-70"
        >
          {status === 'sending' ? 'Enviando' : 'Enviar mensaje'}
          {status === 'sending' ? (
            <LoaderCircle size={16} aria-hidden="true" className="animate-spin" />
          ) : (
            <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
          )}
        </button>
        {extra}
        {status === 'failed' && (
          <p role="alert" className="text-sm text-paper">
            No se pudo enviar. Inténtalo de nuevo o escríbeme a {profile.email}.
          </p>
        )}
      </div>
    </form>
  )
}
