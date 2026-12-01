export default function Chip({ children, tone = 'dark' }) {
  const colors = tone === 'light' ? 'border-line text-ink' : 'border-line text-muted'

  return (
    <span className={`inline-block rounded-full border px-3 py-1 font-mono text-xs ${colors}`}>{children}</span>
  )
}
