import { motion } from 'framer-motion'
import { commitLog } from '../data/content'

export default function About() {
  return (
    <section id="about" className="px-6 py-28">
      <div className="mx-auto grid max-w-5xl gap-16 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mono mb-4 text-xs uppercase tracking-[0.3em] text-teal">About</p>
          <h2 className="display text-3xl font-semibold text-parchment sm:text-4xl">
            From first line of code to shipping AI products
          </h2>
          <p className="mt-5 text-parchment-dim">
            I'm a Nigeria-based full stack developer and AI SaaS builder. I design
            and ship complete products — storefronts, marketplaces, dashboards,
            and AI-powered tools — end to end, from the database up to the pixel.
          </p>
          <p className="mt-4 text-parchment-dim">
            Outside client work, I build my own SaaS tools and teach what I've
            learned, because the fastest way to master a stack is to explain it
            to someone else.
          </p>
        </motion.div>

        {/* Signature: build log */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-xl border border-ink-line bg-ink-soft p-6"
        >
          <p className="mono mb-5 text-xs uppercase tracking-widest text-slate">
            $ git log --oneline --reverse
          </p>
          <ol className="space-y-5 border-l border-ink-line pl-5">
            {commitLog.map((c, i) => (
              <motion.li
                key={c.hash}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.4 }}
                className="relative"
              >
                <span className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full bg-amber" />
                <div className="mono text-xs text-slate">
                  {c.hash} <span className="text-teal">[{c.tag}]</span>
                </div>
                <div className="text-sm text-parchment">{c.msg}</div>
                <div className="mono text-[11px] text-parchment-dim">{c.date}</div>
              </motion.li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  )
}
