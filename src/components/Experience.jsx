import { motion } from 'framer-motion'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-28">
      <div className="mx-auto max-w-3xl">
        <div className="mb-14">
          <p className="mono mb-4 text-xs uppercase tracking-[0.3em] text-teal">Experience</p>
          <h2 className="display text-3xl font-semibold text-parchment sm:text-4xl">
            Where the work has been
          </h2>
        </div>

        {experience.map((e) => (
          <motion.div
            key={e.role}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-l-2 border-amber pl-6"
          >
            <h3 className="display text-xl font-semibold text-parchment">{e.role}</h3>
            <p className="mono mt-1 text-xs uppercase tracking-widest text-slate">{e.period}</p>
            <ul className="mt-4 space-y-2">
              {e.points.map((pt) => (
                <li key={pt} className="text-sm text-parchment-dim">
                  {pt}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
