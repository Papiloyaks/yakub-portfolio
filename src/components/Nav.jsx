import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#courses', label: 'Courses' },
  { href: '#contact', label: 'Contact' },
  { href: '#blog', label: 'Blog' },
]

export default function Nav({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'border-b border-ink-line/70 bg-ink/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="display text-lg font-semibold text-parchment">
          Yakub<span className="text-amber">.</span>
        </a>

        <ul className="mono hidden items-center gap-8 text-xs uppercase tracking-widest text-slate md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-amber">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-line text-parchment transition-colors hover:border-amber hover:text-amber"
          >
            {theme === 'dark' ? <FiSun size={15} /> : <FiMoon size={15} />}
          </button>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-line text-parchment md:hidden"
          >
            {open ? <FiX size={16} /> : <FiMenu size={16} />}
          </button>
          <a
            href="#contact"
            className="mono hidden rounded-full bg-amber px-5 py-2 text-xs font-medium uppercase tracking-widest text-ink transition-transform hover:scale-105 md:block"
          >
            Hire Me
          </a>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mono overflow-hidden border-t border-ink-line bg-ink px-6 text-sm uppercase tracking-widest text-slate md:hidden"
          >
            {links.map((l) => (
              <li key={l.href} className="border-b border-ink-line/50 py-4">
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
