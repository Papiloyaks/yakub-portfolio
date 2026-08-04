import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { testimonials } from '../data/content'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const next = () => setI((i + 1) % testimonials.length)
  const prev = () => setI((i - 1 + testimonials.length) % testimonials.length)
  const t = testimonials[i]

  return (
    <section className="px-6 py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mono mb-4 text-xs uppercase tracking-[0.3em] text-teal">Testimonials</p>
        <div className="relative min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <p className="text-amber">&#9733;&#9733;&#9733;&#9733;&#9733;</p>
              <p className="display mt-4 text-xl font-medium text-parchment sm:text-2xl">
                "{t.quote}"
              </p>
              <p className="mono mt-5 text-xs uppercase tracking-widest text-slate">
                {t.name} &middot; {t.role}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-line text-parchment hover:border-amber hover:text-amber"
          >
            <FiChevronLeft />
          </button>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-line text-parchment hover:border-amber hover:text-amber"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </section>
  )
}
