import { FaCertificate } from 'react-icons/fa6'
import { profile } from '../data/profile'
import { PillButton } from './ui/PillButton'
import { Reveal } from './ui/Reveal'
import { SectionLabel } from './ui/SectionLabel'
import { Sparkle } from './ui/Sparkle'

// Positions/rotations for the sticker tags overlapping the photo.
const tagLayout = [
  'left-0 sm:left-[-6%] bottom-[30%] -rotate-12 bg-night text-cream',
  'right-0 sm:right-[-4%] bottom-[38%] rotate-[-8deg] bg-night text-cream',
  'left-[22%] bottom-[20%] rotate-6 bg-brand text-night',
  'right-[2%] bottom-[16%] -rotate-12 bg-night text-cream',
  'left-[8%] bottom-[6%] rotate-[-3deg] bg-brand text-night',
]

function PhotoCollage() {
  const { src } = profile.portrait
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      {/* angled orange frame */}
      <div
        className="absolute inset-0 translate-x-4 translate-y-4 bg-brand"
        style={{ clipPath: 'polygon(0 0, 82% 0, 100% 14%, 100% 100%, 0 100%)' }}
        aria-hidden="true"
      />
      <div
        className="relative aspect-[4/5] overflow-hidden"
        style={{ clipPath: 'polygon(0 0, 82% 0, 100% 14%, 100% 100%, 0 100%)' }}
      >
        <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-[50%_25%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
      </div>
      {profile.aboutTags.map((tag, i) => (
        <span
          key={tag}
          className={`absolute whitespace-nowrap rounded-full border-2 border-cream/80 px-3.5 py-1 font-display text-sm font-bold shadow-lg ${tagLayout[i % tagLayout.length]}`}
        >
          {tag}
        </span>
      ))}
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="relative overflow-hidden border-t-[3px] border-brand bg-band py-24 text-cream md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <PhotoCollage />
          </Reveal>

          <Reveal delay={0.1}>
            <SectionLabel onDark>About Me</SectionLabel>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
              Who is <span className="text-brand">{profile.firstName}</span>?<Sparkle className="text-cream" />
            </h2>
            <div className="mt-6 space-y-4 text-cream-muted">
              {profile.bio.map((p) => (
                <p key={p.slice(0, 20)} className="leading-relaxed">{p}</p>
              ))}
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {profile.certifications.map((c) => (
                <li key={c} className="inline-flex items-center gap-2 rounded-full border border-cream/15 px-3 py-1.5 text-xs text-cream/85">
                  <FaCertificate className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <PillButton href={profile.github} variant="outlineDark">GitHub Profile</PillButton>
              <span className="font-script text-5xl leading-none text-cream" aria-hidden="true">
                {profile.firstName}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Stats */}
        <ul className="mt-20 grid gap-8 border-t border-cream/10 pt-12 sm:grid-cols-3">
          {profile.stats.map((s, i) => (
            <Reveal as="li" key={s.label} delay={i * 0.1} className="flex items-center gap-5 sm:justify-center">
              <span className="relative flex items-center" aria-hidden="true">
                <span className="h-5 w-5 rounded-full bg-cream" />
                <span className="-ml-2 h-5 w-5 rounded-full bg-brand" />
              </span>
              <span className="h-12 w-px bg-cream/15" aria-hidden="true" />
              <div>
                <p className="font-display text-5xl font-bold leading-none">{s.value}</p>
                <p className="mt-1.5 text-sm text-cream-muted">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
