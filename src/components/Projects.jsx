import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <section id="work" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14">
          <p className="mono mb-4 text-xs uppercase tracking-[0.3em] text-teal">Featured Work</p>
          <h2 className="display text-3xl font-semibold text-parchment sm:text-4xl">
            Products I've shipped
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((p, i) => {
            const hasLink = Boolean(p.link)
            const CardTag = hasLink ? motion.a : motion.div

            return (
              <CardTag
                key={p.name + i}
                {...(hasLink ? { href: p.link, target: '_blank', rel: 'noopener noreferrer' } : {})}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={hasLink ? { y: -6 } : {}}
                className={`group rounded-xl border border-ink-line bg-ink-soft p-7 transition-colors ${
                  hasLink
                    ? 'cursor-pointer hover:border-amber/50'
                    : 'opacity-60'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="mono text-xs uppercase tracking-widest text-teal">{p.tag}</p>
                    <h3 className="display mt-2 text-xl font-semibold text-parchment">{p.name}</h3>
                  </div>
                  {hasLink && (
                    <FiArrowUpRight className="text-slate transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-amber" />
                  )}
                </div>
                <p className="mt-4 text-sm text-parchment-dim">{p.desc}</p>
                <div className="mono mt-5 flex flex-wrap gap-2 text-[11px] uppercase tracking-wide text-slate">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-full border border-ink-line px-2.5 py-1">
                      {s}
                    </span>
                  ))}
                </div>
              </CardTag>
            )
          })}
        </div>
      </div>
    </section>
  )
}