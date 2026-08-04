import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiGithub, FiLinkedin, FiMapPin, FiCheck, FiAlertCircle } from 'react-icons/fi'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function Contact({ interest }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    if (interest?.type === 'course') {
      setForm((f) => ({
        ...f,
        message: `Hi Yakub, I'd like to be notified when the "${interest.label}" course is available.`,
      }))
    }
  }, [interest])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, type: interest?.type || 'general' }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong.')
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message)
    }
  }

  return (
    <section id="contact" className="px-6 py-28">
      <div className="mx-auto grid max-w-5xl gap-16 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mono mb-4 text-xs uppercase tracking-[0.3em] text-teal">Contact</p>
          <h2 className="display text-3xl font-semibold text-parchment sm:text-4xl">
            Let's build something
          </h2>
          <p className="mt-4 text-parchment-dim">
            Have a project in mind, or want to talk about a course? Reach out —
            I usually reply within a day.
          </p>

          <div className="mono mt-8 space-y-4 text-sm text-parchment-dim">
            <a href="mailto:hello@yakubyusuf.dev" className="flex items-center gap-3 hover:text-amber">
              <FiMail /> hello@yakubyusuf.dev
            </a>
            <span className="flex items-center gap-3">
              <FiMapPin /> Lagos, Nigeria
            </span>
            <a href="#" className="flex items-center gap-3 hover:text-amber">
              <FiGithub /> github.com/yakubyusuf
            </a>
            <a href="#" className="flex items-center gap-3 hover:text-amber">
              <FiLinkedin /> linkedin.com/in/yakubyusuf
            </a>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-4"
          onSubmit={handleSubmit}
        >
          {interest?.type === 'course' && (
            <p className="mono rounded-lg border border-teal/40 bg-teal/10 px-4 py-2 text-xs text-teal">
              Re: {interest.label}
            </p>
          )}
          <div>
            <label className="mono mb-2 block text-xs uppercase tracking-widest text-slate">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              minLength={2}
              className="w-full rounded-lg border border-ink-line bg-ink-soft px-4 py-3 text-sm text-parchment outline-none focus:border-amber"
            />
          </div>
          <div>
            <label className="mono mb-2 block text-xs uppercase tracking-widest text-slate">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-ink-line bg-ink-soft px-4 py-3 text-sm text-parchment outline-none focus:border-amber"
            />
          </div>
          <div>
            <label className="mono mb-2 block text-xs uppercase tracking-widest text-slate">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              required
              minLength={10}
              className="w-full rounded-lg border border-ink-line bg-ink-soft px-4 py-3 text-sm text-parchment outline-none focus:border-amber"
            />
          </div>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="mono w-full rounded-lg bg-amber py-3 text-xs font-semibold uppercase tracking-widest text-ink transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'loading' ? 'Sending...' : 'Send Message'}
          </button>

          {status === 'success' && (
            <p className="flex items-center gap-2 text-sm text-teal">
              <FiCheck /> Message sent — I'll get back to you soon.
            </p>
          )}
          {status === 'error' && (
            <p className="flex items-center gap-2 text-sm text-red-400">
              <FiAlertCircle /> {errorMsg}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  )
}