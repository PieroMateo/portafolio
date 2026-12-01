import { profile } from '../../data/profile'
import Reveal from '../ui/Reveal'
import TimelineMarks from './TimelineMarks'

// Trayectoria en lista: móvil, tablet y movimiento reducido. En escritorio se usa TimelineScene.
export default function TimelineList() {
  return (
    <section
      id="trayectoria"
      aria-labelledby="timeline-title"
      data-surface="light"
      className="bg-paper px-5 pt-8 pb-28 text-ink md:px-10 md:pt-24"
    >
      <h2
        id="timeline-title"
        className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-none font-extrabold tracking-tightest"
      >
        Trayectoria
      </h2>

      <ol className="mt-12 border-l border-ink/15">
        {profile.timeline.map((item, index) => (
          <li key={item.title} className="relative pb-10 pl-6 last:pb-0">
            <span className="absolute top-1.5 -left-[5px] size-2.5 rounded-full bg-edge" aria-hidden="true" />
            <Reveal delay={index * 0.05}>
              <p className="font-mono text-sm">{item.period}</p>
              <h3 className="mt-2 font-display text-2xl leading-tight font-extrabold tracking-tightest">{item.title}</h3>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-ink/70">{item.text}</p>
              {item.marks.length > 0 && (
                <div className="mt-4">
                  <TimelineMarks marks={item.marks} tone="light" />
                </div>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
