import { motion } from 'framer-motion'
import { FaCheck } from 'react-icons/fa6'
import { featuredProjects } from '../data/projects'
import { fdePipeline } from '../data/profile'

const slug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const line = (i) => ({
  initial: { opacity: 0, x: -10 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.45, delay: 0.6 + i * 0.35, ease: [0.22, 1, 0.36, 1] },
})

// Hero visual: a terminal-style "deployment console" built from the real
// deployed projects in data/projects.js, so it stays in sync with the site.
export function DeployConsole() {
  const steps = featuredProjects.length
  return (
    <div className="relative w-[310px] sm:w-[380px]">
      {/* offset orange block, echoing the About-section frame */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[26px] bg-brand" aria-hidden="true" />

      <div
        role="img"
        aria-label={`Deployment console: ${featuredProjects.map((p) => `${p.title} live, ${p.metric.value} ${p.metric.label}`).join('; ')}`}
        className="relative overflow-hidden rounded-[26px] border border-cream/10 bg-night text-cream shadow-[0_30px_80px_rgba(28,21,16,0.35)] dark:bg-band-card"
      >
        {/* title bar */}
        <div className="flex items-center gap-2 border-b border-cream/10 px-5 py-3.5">
          <span className="h-3 w-3 rounded-full bg-brand" />
          <span className="h-3 w-3 rounded-full bg-cream/25" />
          <span className="h-3 w-3 rounded-full bg-cream/25" />
          <span className="ml-3 font-mono text-xs text-cream/50">fde@mustansir ~ /deployments</span>
        </div>

        <div className="space-y-4 px-5 pb-6 pt-5 font-mono text-[13px]">
          <motion.p {...line(-1)} className="text-cream/60">
            <span className="text-brand">$</span> fde status --live
          </motion.p>

          <ul className="space-y-3">
            {featuredProjects.map((p, i) => (
              <motion.li key={p.title} {...line(i)} className="rounded-xl border border-cream/10 bg-cream/[0.03] px-3.5 py-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="truncate text-cream">{slug(p.title)}</span>
                  <span className="flex shrink-0 items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-brand">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
                    </span>
                    live
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-cream/10">
                    <motion.div
                      className="h-full rounded-full bg-brand"
                      initial={{ width: 0 }}
                      animate={{ width: p.metric.value }}
                      transition={{ duration: 1.1, delay: 0.9 + i * 0.35, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <span className="text-xs text-cream/70">{p.metric.value}</span>
                </div>
              </motion.li>
            ))}
          </ul>

          {/* FDE pipeline */}
          <motion.div {...line(steps)} className="border-t border-cream/10 pt-4">
            <p className="mb-3 text-cream/60">
              <span className="text-brand">$</span> pipeline
            </p>
            <ol className="flex items-center justify-between">
              {fdePipeline.map((step, i) => (
                <li key={step} className="flex flex-1 items-center last:flex-none">
                  <span className="flex flex-col items-center gap-1.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-night">
                      <FaCheck className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                    <span className="text-[10px] uppercase tracking-wide text-cream/60">{step}</span>
                  </span>
                  {i < fdePipeline.length - 1 && <span className="mx-1 mb-5 h-px flex-1 border-t border-dashed border-cream/25" />}
                </li>
              ))}
            </ol>
          </motion.div>

          <motion.p {...line(steps + 1)} className="text-cream/60">
            <span className="text-brand">$</span> <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-brand" />
          </motion.p>
        </div>
      </div>
    </div>
  )
}
