// Marco de ventana para las capturas: barra con tres puntos y una "URL".
export default function BrowserFrame({ url, children, className = '' }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-surface ${className}`}>
      <div className="flex h-9 items-center gap-3 border-b border-line px-4">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-edge" />
          <span className="size-2.5 rounded-full bg-edge" />
          <span className="size-2.5 rounded-full bg-edge" />
        </div>
        <p className="truncate rounded-full bg-ink px-3 py-0.5 font-mono text-[11px] text-muted">{url}</p>
      </div>
      {children}
    </div>
  )
}
