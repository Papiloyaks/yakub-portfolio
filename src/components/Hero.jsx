import ParticleField from './ParticleField'
import { motion, useScroll, useTransform } from 'framer-motion'

const snippets = [
  { code: 'const app = express()', top: '18%', left: '6%', delay: 0 },
  { code: 'paystack.initialize()', top: '68%', left: '10%', delay: 0.6 },
  { code: 'export default function', top: '28%', left: '80%', delay: 1.2 },
  { code: "model.generate('gpt')", top: '72%', left: '76%', delay: 0.3 },
  { code: 'db.connect(MONGO_URI)', top: '48%', left: '3%', delay: 0.9 },
]


  export default function Hero() {
  const { scrollYProgress } = useScroll()
  const blobY1 = useTransform(scrollYProgress, [0, 1], [0, 200])
  const blobY2 = useTransform(scrollYProgress, [0, 1], [0, -150])
  const textY = useTransform(scrollYProgress, [0, 0.3], [0, -60])
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  return (
   <section id="top" className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
  <ParticleField />
  {/* rest stays the same */}
      {/* floating code snippets */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        {snippets.map((s, i) => (
          <motion.span
            key={i}
            className="mono absolute text-xs text-slate/40"
            style={{ top: s.top, left: s.left }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: [0, 0.7, 0.7, 0], y: [10, -6, -6, -14] }}
            transition={{ duration: 6, delay: s.delay, repeat: Infinity, repeatDelay: 2 }}
          >
            {s.code}
          </motion.span>
        ))}
      </div>

      {/* gradient blob */}
     <motion.div
        style={{ y: blobY1 }}
        className="pointer-events-none absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-amber/10 blur-3xl"
      />
      <motion.div
        style={{ y: blobY2 }}
        className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-teal/10 blur-3xl"
      />

      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative mx-auto max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mono mb-6 text-xs uppercase tracking-[0.3em] text-teal"
        >
          $ whoami
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="display text-5xl  font-semibold leading-[1.05] text-parchment sm:text-6xl md:text-7xl"
        >
          Yakub Yusuf
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="display mt-3 text-2xl font-medium text-slate sm:text-3xl"
        >
          Full Stack Developer &amp; AI SaaS Builder
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mono mt-5 text-sm tracking-wide text-amber"
        >
          React &middot; Next.js &middot; Node.js &middot; MongoDB &middot; AI APIs
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 max-w-xl text-lg text-parchment-dim"
        >
          I build modern websites, AI-powered tools, and business software — and
          teach other developers how to do the same.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#contact"
            className="rounded-full bg-amber px-7 py-3 text-sm font-semibold uppercase tracking-widest text-ink transition-transform hover:scale-105"
          >
            Hire Me
          </a>
          <a
            href="#work"
            className="mono rounded-full border border-ink-line px-7 py-3 text-sm uppercase tracking-widest text-parchment transition-colors hover:border-amber hover:text-amber"
          >
            View Projects
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};
