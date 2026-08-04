import { motion } from 'framer-motion'
import { courses } from '../data/content'

export default function Courses({ onNotify }) {
  return (
    <section id="courses" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14">
          <p className="mono mb-4 text-xs uppercase tracking-[0.3em] text-teal">Learn</p>
          <h2 className="display text-3xl font-semibold text-parchment sm:text-4xl">
            Learn to build what I build
          </h2>
          <p className="mt-4 max-w-xl text-parchment-dim">
            Practical courses on web development, full stack engineering, and AI
            — taught the way I learned it: by shipping real projects.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {courses.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex flex-col justify-between rounded-xl border border-ink-line bg-ink-soft p-6"
            >
              <div>
                <div className="mono flex items-center gap-3 text-[11px] uppercase tracking-widest text-slate">
                  <span className="rounded-full border border-teal/40 px-2.5 py-1 text-teal">{c.level}</span>
                  <span>{c.duration}</span>
                </div>
                <h3 className="display mt-4 text-lg font-semibold text-parchment">{c.title}</h3>
                <p className="mt-2 text-sm text-parchment-dim">{c.summary}</p>
              </div>
              <button
                onClick={() => onNotify({ type: 'course', label: c.title })}
                className="mono mt-6 self-start rounded-full border border-amber px-5 py-2 text-xs uppercase tracking-widest text-amber transition-colors hover:bg-amber hover:text-ink"
              >
                Notify Me
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}