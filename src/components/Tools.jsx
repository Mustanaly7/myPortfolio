import { tools } from '../data/tools'
import { Reveal } from './ui/Reveal'
import { SectionLabel } from './ui/SectionLabel'
import { Sparkle } from './ui/Sparkle'

export function Tools() {
  return (
    <section id="skills" className="bg-canvas pb-16 sm:pb-24 md:pb-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mb-10 text-center sm:mb-14">
          <SectionLabel>My Favorite Tools</SectionLabel>
          <h2 className="mt-4 text-[2rem] font-bold leading-tight min-[375px]:text-4xl sm:text-5xl">
            <span className="text-brand">Exploring the Tools</span>
            <Sparkle />
            <br />
            Behind My Work
          </h2>
        </Reveal>

        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {tools.map(({ name, icon: Icon, color, category }, i) => (
            <Reveal as="li" key={name} delay={(i % 5) * 0.06}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-card p-4 pt-6 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(28,21,16,0.10)]">
                <span className="absolute right-3 top-3 rounded-full bg-night px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-cream dark:bg-canvas">
                  {category}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-canvas" style={{ color }}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-4 font-display text-[15px] font-bold min-[375px]:text-base sm:text-lg">{name}</p>
                <span className="mt-4 block h-1 w-1/2 rounded-full bg-brand transition-all duration-500 group-hover:w-full" aria-hidden="true" />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
