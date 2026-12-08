import { motion } from 'framer-motion'
import { FaLungs, FaCommentDots, FaHeartPulse, FaQuoteLeft } from 'react-icons/fa6'
import { profile } from '../data/profile'
import { HeroStage } from './HeroStage'
import { HireBadge } from './HireBadge'
import { Marquee } from './Marquee'
import { PillButton } from './ui/PillButton'
import { Sparkle, Star } from './ui/Sparkle'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

function Socials() {
  return (
    <ul className="flex gap-2.5">
      {profile.socials.map(({ name, url, icon: Icon }) => (
        <li key={name}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink transition-all hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-night"
          >
            <Icon className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Hero() {
  const chipStyles = ['bg-night text-cream dark:bg-band-card', 'bg-brand text-night']
  let chipIndex = 0

  return (
    <section id="hero" className="relative overflow-hidden bg-canvas pt-28 sm:pt-32 md:pt-36">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* Heading block */}
        <div className="relative z-30 text-center">
          <motion.div {...fadeUp(0)} className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-card whitespace-nowrap py-1.5 pl-1.5 pr-3.5 text-[11px] font-medium shadow-sm min-[375px]:pr-4 min-[375px]:text-xs sm:text-sm">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-night text-brand dark:bg-band-card">
              <Star className="h-3 w-3" />
            </span>
            {profile.role}
          </motion.div>

          <motion.h1 {...fadeUp(0.08)} className="font-display text-[2.2rem] font-bold leading-[1.05] min-[375px]:text-[2.6rem] sm:text-6xl lg:text-7xl">
            I'm <span className="text-brand">{profile.fullName}</span>
            <Sparkle />
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="mx-auto mt-4 max-w-2xl text-[15px] text-muted sm:text-lg">
            {profile.tagline}
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <PillButton href="#projects" size="responsive">Deployments</PillButton>
            <a
              href="#contact"
              className="rounded-full border-2 border-ink bg-canvas px-6 py-2.5 text-base font-semibold sm:px-7 sm:py-3 sm:text-lg text-ink transition-colors hover:bg-ink hover:text-canvas"
            >
              Let's Build
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -top-4 right-0 hidden xl:block"
          >
            <HireBadge />
          </motion.div>
        </div>

        {/* Stage with side columns */}
        <div className="mt-8 grid items-end gap-8 pb-10 xl:mt-2 xl:grid-cols-[1fr_minmax(0,500px)_1fr] xl:gap-6 xl:pb-12">
          {/* Left: socials + highlight */}
          <motion.div
            {...fadeUp(0.3)}
            className="relative z-30 order-2 flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left xl:order-1 xl:mb-6 xl:flex-col xl:items-start xl:gap-10"
          >
            <div className="flex flex-col items-center sm:items-start">
              <p className="mb-3 text-sm text-muted">Follow Me On</p>
              <Socials />
            </div>

            <div className="flex flex-col items-center sm:items-end xl:items-start">
              <div className="mb-3 flex" aria-hidden="true">
                {[FaLungs, FaCommentDots, FaHeartPulse].map((Icon, i) => (
                  <span key={i} className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-canvas bg-night text-brand first:ml-0 dark:bg-band-card">
                    <Icon className="h-4 w-4" />
                  </span>
                ))}
              </div>
              <p className="font-display text-xl font-bold">
                <span className="text-brand">3 AI Systems</span> in Production
              </p>
              <p className="text-sm text-muted">Scoped, built & shipped end-to-end</p>
            </div>
          </motion.div>

          {/* Centre: background stage */}
          <div className="relative z-10 order-1 xl:order-2">
            <HeroStage />
          </div>

          {/* Right: quote + chips */}
          <motion.div
            {...fadeUp(0.4)}
            className="relative z-30 order-3 hidden flex-col items-center gap-8 text-center xl:flex xl:mb-6 xl:items-end xl:text-right"
          >
            <div className="max-w-xs">
              <FaQuoteLeft className="mx-auto mb-2 h-7 w-7 text-brand xl:ml-auto xl:mr-0" aria-hidden="true" />
              <p className="text-lg leading-snug text-muted">{profile.quote}</p>
            </div>
            <div className="flex flex-col items-center gap-2 xl:items-end">
              {profile.heroChips.map((row, r) => (
                <div key={r} className="flex items-center gap-2">
                  {r === 1 && (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-night" aria-hidden="true">
                      <Star className="h-3.5 w-3.5" />
                    </span>
                  )}
                  {row.map((chip) => (
                    <span
                      key={chip}
                      style={{ animationDelay: `${(chipIndex * 0.6) % 3}s` }}
                      className={`animate-float rounded-full px-3.5 py-1.5 text-sm font-semibold ${chipStyles[chipIndex++ % 2]}`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <Marquee />
    </section>
  )
}
