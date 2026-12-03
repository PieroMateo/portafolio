/*
 * Ilustración de una tecnología, como un objeto en un escaparate: el logo real, grande,
 * iluminado desde arriba, con su resplandor detrás, una cuadrícula tenue y su sombra en el suelo.
 * Sin imágenes externas: todo sale del ícono y de la paleta.
 * Con `caption` lleva el nombre y la categoría abajo (las tarjetas del cilindro); sin él, solo la imagen.
 */
const light = 'color-mix(in srgb, var(--color-paper) 18%, transparent)'

export default function TechArt({ tech, caption = false, className = '' }) {
  const Icon = tech.icon

  return (
    <div className={`relative overflow-hidden bg-shade ${className}`}>
      {/* Luz cenital */}
      <div aria-hidden="true" className="absolute inset-0" style={{ background: `radial-gradient(110% 65% at 50% 0%, ${light}, transparent 62%)` }} />
      {/* Cuadrícula que se desvanece hacia los bordes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(closest-side,var(--color-ink),transparent)]"
      />
      {/* Sombra en el suelo y resplandor detrás del logo: degradados, no desenfoques.
          Las tarjetas giran en 3D, y un desenfoque se volvería a dibujar en cada cuadro */}
      <div
        aria-hidden="true"
        className="absolute top-[71%] left-1/2 h-[12%] w-[70%] -translate-x-1/2"
        style={{ background: 'radial-gradient(closest-side, var(--color-shade), transparent)' }}
      />
      <div
        aria-hidden="true"
        className="absolute top-[42%] left-1/2 size-[80%] -translate-1/2"
        style={{ background: `radial-gradient(closest-side, ${light}, transparent)` }}
      />
      <Icon aria-hidden="true" className="absolute top-[42%] left-1/2 size-[42%] -translate-1/2 text-paper" />

      {caption && (
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-shade to-transparent px-5 pt-12 pb-5">
          <p className="font-display text-2xl leading-none font-extrabold tracking-tightest text-paper">{tech.name}</p>
          <p className="mt-1.5 text-sm text-muted">{tech.category}</p>
        </div>
      )}
    </div>
  )
}
