import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { navLinks, profile } from '../data/profile'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

const ids = navLinks.map((l) => l.id)

export function Navbar({ theme, onToggleTheme }) {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Main"
        className={`mx-auto max-w-6xl rounded-[28px] bg-night/95 px-3 py-2.5 backdrop-blur-md transition-shadow duration-300 dark:border dark:border-cream/10 ${scrolled ? 'shadow-[0_10px_40px_rgba(28,21,16,0.25)]' : ''}`}
      >
        <div className="flex items-center justify-between gap-4 pl-2">
          <Logo name={profile.firstName} />

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? 'true' : undefined}
                  className={`relative px-3 py-2 text-sm transition-colors ${active === l.id ? 'text-brand' : 'text-cream/75 hover:text-cream'}`}
                >
                  {l.label}
                  {active === l.id && (
                    <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a
              href="#contact"
              className="hidden rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-night transition-colors hover:bg-brand sm:inline-block"
            >
              Let's Connect
            </a>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <FaXmark className="h-4 w-4" /> : <FaBars className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden lg:hidden"
            >
              <ul className="flex flex-col gap-1 px-2 pb-2 pt-3">
                {navLinks.map((l) => (
                  <li key={l.id}>
                    <a
                      href={`#${l.id}`}
                      onClick={() => setOpen(false)}
                      className={`block rounded-2xl px-4 py-3 text-base ${active === l.id ? 'bg-cream/10 text-brand' : 'text-cream/80'}`}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li className="sm:hidden">
                  <a href="#contact" onClick={() => setOpen(false)} className="mt-1 block rounded-full bg-brand px-4 py-3 text-center font-semibold text-night">
                    Let's Connect
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
