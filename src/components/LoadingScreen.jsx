import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-ink"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.span
            className="display text-5xl font-semibold text-parchment"
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0em' }}
            transition={{ duration: 0.6 }}
          >
            YY<span className="text-amber">.</span>
          </motion.span>
          <motion.p
            className="mono mt-4 text-xs tracking-[0.3em] text-slate uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            $ booting portfolio...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
