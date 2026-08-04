import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [pointerFine, setPointerFine] = useState(true)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    setPointerFine(mq.matches)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!mq.matches || reduceMotion) return

    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    const over = (e) => setHovering(Boolean(e.target.closest('a, button')))

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    document.documentElement.classList.add('custom-cursor-active')

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      document.documentElement.classList.remove('custom-cursor-active')
    }
  }, [])

  if (!pointerFine) return null

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-100 h-2 w-2 rounded-full bg-amber"
        animate={{ x: pos.x - 4, y: pos.y - 4, scale: hovering ? 0 : 1 }}
        transition={{ type: 'spring', stiffness: 800, damping: 40 }}
      />
      <motion.div
        className="pointer-events-none fixed z-100 rounded-full border border-amber"
        animate={{
          x: pos.x - (hovering ? 24 : 14),
          y: pos.y - (hovering ? 24 : 14),
          width: hovering ? 48 : 28,
          height: hovering ? 48 : 28,
          opacity: hovering ? 0.6 : 0.4,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      />
    </>
  );
};