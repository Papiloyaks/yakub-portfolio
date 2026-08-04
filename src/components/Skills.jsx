import { motion } from 'framer-motion'
import { skills } from '../data/content'

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <p className="mono mb-4 text-xs uppercase tracking-[0.3em] text-teal">Skills</p>
          <h2 className="display text-3xl font-semibold text-parchment sm:text-4xl">
            The stack I ship with
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(skills).map(([category, items], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="rounded-xl border border-ink-line bg-ink-soft/60 p-6 backdrop-blur-sm transition-colors hover:border-amber/50"
            >
              <h3 className="mono mb-4 text-xs uppercase tracking-widest text-amber">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item} className="text-sm text-parchment-dim transition-colors hover:text-parchment">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
