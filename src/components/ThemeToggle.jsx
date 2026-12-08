import { AnimatePresence, motion } from 'framer-motion'
import { FaMoon, FaSun } from 'react-icons/fa6'

export function ThemeToggle({ theme, onToggle }) {
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-cream/20 text-cream transition-colors hover:border-brand hover:text-brand"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 14, opacity: 0, rotate: -45 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: 45 }}
          transition={{ duration: 0.2 }}
        >
          {dark ? <FaSun className="h-4 w-4" /> : <FaMoon className="h-4 w-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
