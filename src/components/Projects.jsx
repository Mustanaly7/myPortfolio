import { FaArrowUpRightFromSquare, FaCode, FaDownload } from 'react-icons/fa6'
import { featuredProjects, otherProjects } from '../data/projects'
import { profile } from '../data/profile'
import { PillButton } from './ui/PillButton'
import { Reveal } from './ui/Reveal'
import { SectionLabel } from './ui/SectionLabel'
import { Sparkle } from './ui/Sparkle'

function CodeButton({ repo }) {
  if (!repo) return null
  return (
    <a
      href={repo}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full border-2 border-cream/25 px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:border-brand hover:text-brand"
    >
      <FaCode className="h-4 w-4" aria-hidden="true" /> Code
    </a>
  )
}

function FeaturedProjectCard({ project, index }) {
  const flip = index % 2 === 1
  return (
    <Reveal as="article" className="group grid items-center gap-8 rounded-3xl border border-cream/10 bg-band-card p-4 sm:p-5 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className={`relative block aspect-[16/10] overflow-hidden rounded-2xl bg-night ${flip ? 'lg:order-2' : ''}`}
      >
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </a>

      <div className={`px-2 pb-4 lg:pb-0 ${flip ? 'lg:order-1 lg:pl-6' : 'lg:pr-6'}`}>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="rounded-md bg-brand px-2.5 py-1 text-xs font-semibold text-night">{t}</span>
          ))}
        </div>
        <h3 className="mt-4 text-2xl font-bold text-cream sm:text-3xl">{project.title}</h3>
        {project.problem && (
          <p className="mt-3 text-sm leading-relaxed text-cream/90">
            <span className="mr-2 text-xs font-bold uppercase tracking-[0.14em] text-brand">Problem</span>
            {project.problem}
          </p>
        )}
        <p className="mt-3 text-sm leading-relaxed text-cream-muted">
          <span className="mr-2 text-xs font-bold uppercase tracking-[0.14em] text-brand">Solution</span>
          {project.description}
        </p>

        <div className="mt-6 flex items-end gap-3 border-l-4 border-brand pl-4">
          <span className="font-display text-4xl font-extrabold leading-none text-brand">{project.metric.value}</span>
          <span className="pb-1 text-sm text-cream/80">{project.metric.label}</span>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <PillButton href={project.demo} icon={FaArrowUpRightFromSquare}>Live Demo</PillButton>
          <CodeButton repo={project.repo} />
        </div>
      </div>
    </Reveal>
  )
}

function ProjectCard({ project, index }) {
  const { link } = project
  const external = /^https?:/.test(link.href)
  const LinkIcon = link.download ? FaDownload : FaArrowUpRightFromSquare
  return (
    <Reveal as="article" delay={(index % 3) * 0.08} className="group flex flex-col overflow-hidden rounded-2xl border border-cream/10 bg-band-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/40">
      <div className="relative aspect-video overflow-hidden bg-night">
        <img src={project.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span key={t} className="rounded-md bg-night/85 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand backdrop-blur">{t}</span>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold text-cream">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-cream-muted">{project.description}</p>
        {project.metric && (
          <p className="mt-4 flex items-baseline gap-2 border-l-4 border-brand pl-3">
            <span className="font-display text-2xl font-extrabold leading-none text-brand">{project.metric.value}</span>
            <span className="text-xs text-cream/80">{project.metric.label}</span>
          </p>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <a
            href={link.href}
            {...(link.download ? { download: link.download } : {})}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-cream"
          >
            <LinkIcon className="h-3.5 w-3.5" aria-hidden="true" /> {link.label}
          </a>
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-cream/80 hover:text-brand">
              <FaCode className="h-3.5 w-3.5" aria-hidden="true" /> Code
            </a>
          )}
        </div>
      </div>
    </Reveal>
  )
}

export function Projects() {
  return (
    <section id="projects" className="border-y-[3px] border-brand bg-band py-16 text-cream sm:py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mb-10 flex flex-wrap sm:mb-14 items-end justify-between gap-6">
          <div>
            <SectionLabel onDark>Deployments</SectionLabel>
            <h2 className="mt-4 text-[2rem] font-bold leading-tight min-[375px]:text-4xl sm:text-5xl">
              Systems I've Taken
              <Sparkle className="text-cream" />
              <br />
              to <span className="text-brand">Production</span>
            </h2>
          </div>
          <PillButton href={profile.github} variant="outlineDark">More on GitHub</PillButton>
        </Reveal>

        {featuredProjects.length > 0 && (
          <>
            <div className="space-y-8">
              {featuredProjects.map((p, i) => (
                <FeaturedProjectCard key={p.title} project={p} index={i} />
              ))}
            </div>

            <Reveal className="mb-8 mt-14 flex sm:mt-20 items-center gap-4">
              <h3 className="text-2xl font-bold">More Builds</h3>
              <span className="h-px flex-1 bg-cream/10" aria-hidden="true" />
            </Reveal>
          </>
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
