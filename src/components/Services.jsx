import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaArrowRight } from 'react-icons/fa6'
import { services } from '../data/services'
import { PillButton } from './ui/PillButton'
import { Reveal } from './ui/Reveal'
import { SectionLabel } from './ui/SectionLabel'
import { Sparkle } from './ui/Sparkle'

export function Services() {
  const [open, setOpen] = useState(0)

  return (
    <section id="services" className="bg-canvas py-16 sm:py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mb-10 flex flex-wrap sm:mb-12 items-end justify-between gap-6">
          <div>
            <SectionLabel>How I Work as an FDE</SectionLabel>
            <h2 className="mt-4 text-[2rem] font-bold leading-tight min-[375px]:text-4xl sm:text-5xl">
              From <span className="text-brand">Problem to Production</span>
              <Sparkle />
            </h2>
          </div>
          <PillButton href="#projects">See Deployments</PillButton>
        </Reveal>

        <ul className="space-y-4">
          {services.map((s, i) => {
            const isOpen = open === i
            const num = String(i + 1).padStart(2, '0')
            return (
              <Reveal as="li" key={s.title} delay={i * 0.05}>
                <div
                  className={`notch transition-colors duration-300 ${isOpen ? 'bg-band text-cream' : 'bg-card text-ink hover:bg-card/70'}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`service-${i}`}
                    className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 px-5 pb-6 pt-8 text-left sm:grid-cols-[22%_1fr_auto] sm:px-8"
                  >
                    <span className="flex items-center gap-3">
                      <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${isOpen ? 'border-brand/50 text-brand' : 'border-line text-brand'}`}>
                        {num}.
                      </span>
                      <span className={`hidden h-px flex-1 border-t border-dashed sm:block ${isOpen ? 'border-cream/20' : 'border-line'}`} aria-hidden="true" />
                    </span>
                    <span className="font-display text-xl font-bold sm:text-2xl md:text-[1.7rem]">{s.title}</span>
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full bg-brand text-night transition-transform duration-300 ${isOpen ? 'rotate-90' : '-rotate-45'}`}>
                      <FaArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`service-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-8 sm:grid sm:grid-cols-[22%_1fr_auto] sm:gap-4 sm:px-8">
                          <span className="hidden sm:block" />
                          <div>
                            <ul className="flex flex-wrap gap-2">
                              {s.chips.map((c) => (
                                <li key={c} className="rounded-full border border-cream/20 px-3 py-1 text-xs text-cream/85">
                                  {c}
                                </li>
                              ))}
                            </ul>
                            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-cream-muted">{s.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
