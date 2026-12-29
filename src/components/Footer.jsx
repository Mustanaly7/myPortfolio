import { featuredProjects, otherProjects } from '../data/projects'
import { navLinks, profile } from '../data/profile'
import { Logo } from './Logo'

// Main projects first, topped up with other live demos.
const liveDeployments = [
  ...featuredProjects.map((p) => ({ title: p.title, href: p.demo })),
  ...otherProjects.filter((p) => !p.link.download).map((p) => ({ title: p.title, href: p.link.href })),
].slice(0, 3)

export function Footer() {
  return (
    <footer className="border-t-[3px] border-brand bg-band pt-16 text-cream">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 pb-12 md:grid-cols-[2fr_1fr_1.3fr]">
          <div>
            <Logo name={profile.firstName} />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-muted">
              Forward Deployed Engineer in training and CS student: scoping real problems and shipping the ML systems, web apps and Android products that solve them.
            </p>
            <ul className="mt-6 flex gap-2.5">
              {profile.socials.map(({ name, url, icon: Icon }) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 transition-colors hover:border-brand hover:bg-brand hover:text-night"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-brand">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-cream-muted transition-colors hover:text-brand">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-brand">Live Deployments</p>
            <ul className="space-y-2.5 text-sm">
              {liveDeployments.map((p) => (
                <li key={p.title}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="text-cream-muted transition-colors hover:text-brand">
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/10 py-6 text-xs text-cream-muted sm:flex-row">
          <p>© {new Date().getFullYear()} <span className="text-cream">{profile.fullName}</span>. All rights reserved.</p>
          <p>Designed & built by {profile.firstName}</p>
        </div>
      </div>
    </footer>
  )
}
