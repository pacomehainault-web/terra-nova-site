import { useEffect, useRef } from 'react'
import { MARQUEE } from '../content'
import { clamp, prefersReducedMotion, track } from '../lib/scroll'

/** Bandeau de grands mots qui glisse avec le défilement (jamais tout seul). */
export function Marquee() {
  const wrap = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = wrap.current
    const line = row.current
    if (!el || !line || prefersReducedMotion()) return
    return track(el, (rect, vh) => {
      const p = clamp((vh - rect.top) / (vh + rect.height))
      line.style.transform = `translate3d(${-4 - p * 26}%, 0, 0)`
    })
  }, [])

  const words = [...MARQUEE, ...MARQUEE]

  return (
    <div ref={wrap} aria-hidden="true" className="on-paper overflow-hidden bg-paper pt-20 text-ink lg:pt-28">
      <p
        ref={row}
        className="display flex w-max items-center gap-[0.35em] whitespace-nowrap pb-[0.24em] text-[clamp(4.5rem,13vw,12rem)] will-change-transform"
      >
        {words.map((word, i) => (
          <span key={i} className="flex items-center gap-[0.35em]">
            {i % MARQUEE.length === 2 ? (
              <em className="serif">{word}</em>
            ) : (
              <span className={i % 2 ? 'outline-text' : ''}>{word}</span>
            )}
            <span className="inline-block h-[0.12em] w-[0.12em] rounded-full bg-moss" />
          </span>
        ))}
      </p>
    </div>
  )
}
