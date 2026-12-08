import { motion } from 'framer-motion'
import { FaLungs, FaCommentDots, FaHeartPulse, FaQuoteLeft } from 'react-icons/fa6'
import { profile } from '../data/profile'
import { HireBadge } from './HireBadge'
import { Marquee } from './Marquee'
import { PillButton } from './ui/PillButton'
import { Sparkle, Star } from './ui/Sparkle'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

function Portrait() {
  const { src, cutout } = profile.portrait
  if (cutout) {
    return (
      <img
        src={src}
        alt={profile.fullName}
        className="relative h-[380px] w-auto object-contain object-bottom sm:h-[460px]"
        fetchPriority="high"
      />
    )
  }
  return (
    <div className="relative h-[360px] w-[290px] overflow-hidden rounded-t-full border-[6px] border-b-0 border-brand bg-brand sm:h-[440px] sm:w-[340px]">
      <img
        src={src}
        alt={profile.fullName}
        className="h-full w-full object-cover object-[50%_30%]"
        fetchPriority="high"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night/60 to-transparent" />
    </div>
  )
}

export function Hero() {
  const chipStyles = ['bg-night text-cream dark:bg-band-card', 'bg-brand text-night']
  let chipIndex = 0

  return (
    <section id="hero" className="relative overflow-hidden bg-canvas pt-32 md:pt-36">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* Heading block */}
        <div className="relative text-center">
          <motion.div {...fadeUp(0)} className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card py-1.5 pl-1.5 pr-4 text-sm font-medium shadow-sm">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-night text-brand dark:bg-band-card">
              <Star className="h-3 w-3" />
            </span>
            {profile.role}
          </motion.div>

          <motion.h1 {...fadeUp(0.08)} className="font-display text-[2.6rem] font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            I'm <span className="text-brand">{profile.fullName}</span>
            <Sparkle />
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="mt-4 text-base text-muted sm:text-lg">
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -top-4 right-0 hidden xl:block"
          >
            <HireBadge />
          </motion.div>
        </div>

        {/* Three-column area */}
        <div className="mt-10 grid items-end gap-10 lg:mt-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          {/* Left: socials + highlight */}
          <motion.div {...fadeUp(0.3)} className="order-2 flex flex-col items-center gap-10 text-center lg:order-1 lg:mb-28 lg:items-start lg:text-left">
            <div>
              <p className="mb-3 text-sm text-muted">Follow Me On</p>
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
            </div>

            <div>
              <div className="mb-3 flex justify-center lg:justify-start" aria-hidden="true">
                {[FaLungs, FaCommentDots, FaHeartPulse].map((Icon, i) => (
                  <span key={i} className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-canvas bg-night text-brand first:ml-0 dark:bg-band-card">
                    <Icon className="h-4 w-4" />
                  </span>
                ))}
              </div>
              <p className="font-display text-xl font-bold">
                <span className="text-brand">3 ML Models</span> Deployed
              </p>
              <p className="text-sm text-muted">Live on Streamlit · up to 88.2% accuracy</p>
            </div>
          </motion.div>

          {/* Centre: portrait */}
          <div className="relative order-3 flex justify-center lg:order-2">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 select-none font-display text-[20rem] font-extrabold leading-[0.8] text-ink/[0.05] sm:text-[28rem]"
            >
              M
            </span>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <Portrait />
            </motion.div>
            <motion.div {...fadeUp(0.55)} className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-3 whitespace-nowrap">
              <PillButton href="#projects" size="lg">Projects</PillButton>
              <a
                href="#contact"
                className="rounded-full border-2 border-night bg-cream px-7 py-3 text-lg font-semibold text-night transition-colors hover:bg-night hover:text-cream"
              >
                Hire Me
              </a>
            </motion.div>
          </div>

          {/* Right: quote + chips */}
          <motion.div {...fadeUp(0.4)} className="order-1 flex flex-col items-center gap-8 text-center lg:order-3 lg:mb-28 lg:items-end lg:text-right">
            <div className="max-w-xs">
              <FaQuoteLeft className="mx-auto mb-2 h-7 w-7 text-brand lg:ml-auto lg:mr-0" aria-hidden="true" />
              <p className="text-lg leading-snug text-muted">{profile.quote}</p>
            </div>
            <div className="flex flex-col items-center gap-2 lg:items-end">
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
