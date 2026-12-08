import { profile } from '../data/profile'
import { Star } from './ui/Sparkle'

export function Marquee() {
  const items = [...profile.marquee, ...profile.marquee]
  return (
    <div className="relative z-10 overflow-hidden border-b-4 border-brand bg-band py-5" aria-label="Focus areas">
      <ul className="flex w-max animate-marquee items-center">
        {[0, 1].map((copy) =>
          items.map((item, i) => (
            <li key={`${copy}-${i}`} aria-hidden={copy === 1 || i >= profile.marquee.length ? 'true' : undefined} className="flex items-center">
              <span className="whitespace-nowrap px-8 font-display text-2xl font-bold text-cream md:text-3xl">{item}</span>
              <Star className="h-5 w-5 text-brand" />
            </li>
          )),
        )}
      </ul>
    </div>
  )
}
