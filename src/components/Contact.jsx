import { FaClock, FaEnvelope, FaLocationDot } from 'react-icons/fa6'
import { profile } from '../data/profile'
import { PillButton } from './ui/PillButton'
import { Reveal } from './ui/Reveal'
import { SectionLabel } from './ui/SectionLabel'
import { Sparkle } from './ui/Sparkle'

export function Contact() {
  const details = [
    { icon: FaLocationDot, label: 'Location', value: profile.location },
    { icon: FaClock, label: 'Response Time', value: profile.responseTime },
  ]

  return (
    <section id="contact" className="bg-canvas py-16 sm:py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="rounded-3xl border border-line bg-card p-6 sm:p-10">
            <SectionLabel>Contact</SectionLabel>
            <h2 className="mt-4 text-[2rem] font-bold leading-tight min-[375px]:text-4xl sm:text-5xl">
              Let's Build Something <span className="text-brand">Great Together</span>
              <Sparkle />
            </h2>
            <p className="mt-5 max-w-md text-muted">
              Open to ML/AI internships, collaborations, freelance work and new opportunities. Don't hesitate to reach out!
            </p>

            <ul className="mt-8 divide-y divide-line">
              {details.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-center gap-4 py-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/15 text-brand">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-muted">{label}</p>
                    <p className="font-semibold">{value}</p>
                  </div>
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex gap-2.5">
              {profile.socials.map(({ name, url, icon: Icon }) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-all hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-night"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-band p-6 text-cream sm:p-10">
            <span aria-hidden="true" className="pointer-events-none absolute -right-4 -top-12 select-none font-display text-[12rem] font-extrabold leading-none text-cream/[0.04]">
              @
            </span>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-3 py-1 text-xs font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
                </span>
                Available for work
              </span>
              <h3 className="mt-6 text-3xl font-bold">Send me an email</h3>
              <p className="mt-3 text-cream-muted">The best way to reach me is by email — I usually reply within a day.</p>
            </div>

            <div className="relative mt-10">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-brand/40 bg-cream/5 p-4 transition-colors sm:p-5 hover:border-brand hover:bg-cream/10"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-night">
                  <FaEnvelope className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-cream-muted">Click to email me</span>
                  <span className="block font-display text-base font-bold text-brand [overflow-wrap:anywhere] sm:text-xl">
                    {profile.email.split('@')[0]}<wbr />@{profile.email.split('@')[1]}
                  </span>
                </span>
              </a>
              <PillButton href={`mailto:${profile.email}`} className="mt-6">Message Me</PillButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
