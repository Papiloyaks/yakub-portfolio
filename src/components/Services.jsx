import { motion } from 'framer-motion'
import { services } from '../data/content'

export default function Services() {
  return (
    <section id="services" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14">
          <p className="mono mb-4 text-xs uppercase tracking-[0.3em] text-teal">Services</p>
          <h2 className="display text-3xl font-semibold text-parchment sm:text-4xl">
            What I can build for you
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="rounded-xl border border-ink-line p-6 transition-colors hover:border-amber/50 hover:bg-ink-soft/50"
            >
              <span className="mono block h-6 w-6 text-amber">&#9670;</span>
              <h3 className="display mt-3 text-lg font-semibold text-parchment">{s.title}</h3>
              <p className="mt-2 text-sm text-parchment-dim">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
