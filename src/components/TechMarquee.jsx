import { techMarquee } from '../data/content'

export default function TechMarquee() {
  const loop = [...techMarquee, ...techMarquee]
  return (
    <div className="overflow-hidden border-y border-ink-line bg-ink-soft py-6">
      <div className="flex w-max animate-marquee gap-12">
        {loop.map((t, i) => (
          <span key={i} className="mono whitespace-nowrap text-sm uppercase tracking-widest text-slate">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
