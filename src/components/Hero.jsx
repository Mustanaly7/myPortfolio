import { motion } from 'framer-motion'
import { FaArrowRight, FaQuoteLeft } from 'react-icons/fa6'
import { profile } from '../data/profile'
import { featuredProjects } from '../data/projects'
import { HireBadge } from './HireBadge'
import { Marquee } from './Marquee'
import { PillButton } from './ui/PillButton'
import { Sparkle, Star } from './ui/Sparkle'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

const [firstName, ...rest] = profile.fullName.split(' ')
const lastNames = rest.join(' ')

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
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-ink transition-all hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-night"
          >
            <Icon className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  )
}

// The main projects, as a compact list linking to each demo.
function ShippedList() {
  return (
    <div>
      <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
        </span>
        Live in production
      </p>
      <ul className="divide-y divide-line border-y border-line">
        {featuredProjects.map((p, i) => (
          <li key={p.title}>
            <a
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 py-4 sm:gap-4 transition-colors hover:text-brand"
            >
              <span className="w-6 shrink-0 font-display text-sm font-bold text-muted">0{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-bold leading-tight sm:truncate">{p.title}</span>
                <span className="mt-0.5 block text-xs text-muted sm:truncate">{p.tags.join(' · ')}</span>
              </span>
              <span className="text-right">
                <span className="block font-display text-xl font-bold text-brand">{p.metric.value}</span>
                <span className="block text-[11px] text-muted">{p.metric.label}</span>
              </span>
              <FaArrowRight className="h-3.5 w-3.5 shrink-0 -rotate-45 text-muted transition-transform group-hover:rotate-0 group-hover:text-brand" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-canvas pt-28 sm:pt-32 md:pt-36">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 top-20 h-[28rem] w-[28rem] rounded-full bg-brand/20 blur-[120px] dark:bg-brand/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="grid gap-12 pb-12 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-16">
          {/* Left: introduction */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              {...fadeUp(0)}
              className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-card py-1.5 pl-1.5 pr-4 text-xs font-medium whitespace-nowrap shadow-sm sm:text-sm"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-night text-brand dark:bg-band-card">
                <Star className="h-3 w-3" />
              </span>
              {profile.role}
            </motion.div>

            <motion.p {...fadeUp(0.05)} className="font-display text-xl font-semibold text-muted sm:text-2xl">
              Hi, I'm
            </motion.p>
            <motion.h1
              {...fadeUp(0.1)}
              className="font-display text-[3rem] font-bold leading-[0.95] min-[375px]:text-[3.5rem] sm:text-7xl lg:text-[5.5rem]"
            >
              {firstName}
              <br />
              <span className="text-brand">{lastNames}</span>
              <Sparkle />
            </motion.h1>

            <motion.p {...fadeUp(0.18)} className="mt-6 max-w-xl text-base text-muted sm:text-lg">
              {profile.tagline}
            </motion.p>

            <motion.div {...fadeUp(0.26)} className="mt-8 flex flex-nowrap items-center gap-2 min-[375px]:gap-3">
              <PillButton href="#projects" size="responsive">Deployments</PillButton>
              <a
                href="#contact"
                className="whitespace-nowrap rounded-full border-2 border-ink px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-canvas min-[375px]:px-6 min-[375px]:py-2.5 min-[375px]:text-base sm:px-7 sm:py-3 sm:text-lg"
              >
                Let's Build
              </a>
            </motion.div>

            <motion.div {...fadeUp(0.34)} className="mt-10 flex items-center gap-4">
              <span className="text-sm text-muted">Follow me</span>
              <Socials />
            </motion.div>
          </div>

          {/* Right: philosophy + live systems */}
          <motion.div {...fadeUp(0.3)} className="relative min-w-0 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -top-28 right-0 hidden lg:block"
            >
              <HireBadge />
            </motion.div>

            <blockquote className="mb-10 max-w-md">
              <FaQuoteLeft className="mb-3 h-6 w-6 text-brand" aria-hidden="true" />
              <p className="font-display text-2xl font-semibold leading-snug">{profile.quote}</p>
            </blockquote>

            {featuredProjects.length > 0 && <ShippedList />}
          </motion.div>
        </div>

      </div>

      <Marquee />
    </section>
  )
}
