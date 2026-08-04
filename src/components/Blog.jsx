import { motion } from 'framer-motion'
import { blogPosts } from '../data/content'

export default function Blog() {
  return (
    <section id="blog" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14">
          <p className="mono mb-4 text-xs uppercase tracking-[0.3em] text-teal">Writing</p>
          <h2 className="display text-3xl font-semibold text-parchment sm:text-4xl">
            Notes from the build log
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="rounded-xl border border-ink-line bg-ink-soft p-6 transition-colors hover:border-amber/50"
            >
              <div className="mono flex items-center gap-3 text-[11px] uppercase tracking-widest text-slate">
                <span className="rounded-full border border-teal/40 px-2.5 py-1 text-teal">{post.tag}</span>
                <span>{post.date}</span>
                <span>&middot;</span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="display mt-4 text-lg font-semibold text-parchment">{post.title}</h3>
              <p className="mt-2 text-sm text-parchment-dim">{post.excerpt}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}