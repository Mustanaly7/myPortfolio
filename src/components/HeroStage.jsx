import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { featuredProjects } from '../data/projects'
import { fdePipeline } from '../data/profile'

const slug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

// Log lines generated from the real deployed projects, so the scene stays in
// sync with data/projects.js.
const logLines = [
  ...featuredProjects.flatMap((p) => [
    ['discover', `${slug(p.title)}: scoping with stakeholders`],
    ['build', `${slug(p.title)}: training ${p.tags[0]} + ${p.tags[1]} model`],
    ['eval', `${slug(p.title)}: ${p.metric.label.toLowerCase()} = ${p.metric.value}`],
    ['deploy', `${slug(p.title)} → production ✓ live`],
  ]),
  ['iterate', `monitoring ${featuredProjects.length} live systems · feedback loop open`],
]

// Floating metric cards: position per breakpoint and parallax depth.
const cardLayout = [
  { pos: 'left-0 top-[4%] xl:-left-[14%] xl:top-[6%]', depth: 26, float: 5.5 },
  { pos: 'right-0 top-[34%] xl:-right-[8%] xl:top-[2%]', depth: 40, float: 6.5 },
  { pos: 'left-[4%] bottom-[8%] hidden sm:block xl:left-[-2%] xl:bottom-[10%]', depth: 18, float: 7.5 },
]

function usePointerParallax() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 60, damping: 18 })
  const sy = useSpring(y, { stiffness: 60, damping: 18 })
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e) => {
      x.set(e.clientX / window.innerWidth - 0.5)
      y.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce, x, y])

  return { sx, sy }
}

function MetricCard({ project, layout, sx, sy, index }) {
  const x = useTransform(sx, (v) => v * layout.depth)
  const y = useTransform(sy, (v) => v * layout.depth)
  return (
    <motion.div style={{ x, y }} className={`absolute z-20 ${layout.pos}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.8 + index * 0.2 },
          scale: { duration: 0.6, delay: 0.8 + index * 0.2 },
          y: { duration: layout.float, repeat: Infinity, ease: 'easeInOut', delay: 1.4 + index * 0.2 },
        }}
        className="w-[158px] rounded-2xl min-[375px]:w-[166px] border border-line bg-card/90 px-3.5 py-3 shadow-[0_18px_40px_rgba(28,21,16,0.18)] backdrop-blur-md sm:w-[178px]"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[10px] font-semibold text-muted min-[375px]:text-[11px] sm:text-xs">{project.title.split(' ').slice(0, 2).join(' ')}</span>
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
        </div>
        <p className="mt-1 font-display text-2xl font-extrabold leading-none text-ink sm:text-[1.7rem]">{project.metric.value}</p>
        <p className="mt-1 text-[10px] uppercase tracking-wide text-muted sm:text-[11px]">{project.metric.label}</p>
      </motion.div>
    </motion.div>
  )
}

function PipelineSteps() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(2)
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setActive((a) => (a + 1) % fdePipeline.length), 1800)
    return () => clearInterval(id)
  }, [reduce])
  return (
    <ol className="flex gap-1">
      {fdePipeline.map((step, i) => (
        <li
          key={step}
          className={`rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide transition-colors duration-500 sm:text-[10px] ${
            i === active ? 'bg-brand text-night' : 'text-cream/40'
          }`}
        >
          {step}
        </li>
      ))}
    </ol>
  )
}

// Hero background scene: a terminal tilted back into the page, streaming the
// deploy log, with live metric cards floating in front of it.
export function HeroStage() {
  const { sx, sy } = usePointerParallax()
  const rotateY = useTransform(sx, (v) => v * 6)
  const rotateX = useTransform(sy, (v) => 30 - v * 4)
  const lines = [...logLines, ...logLines]

  return (
    <div className="relative mx-auto h-[300px] w-full max-w-[520px] sm:h-[360px] lg:h-[430px]" aria-hidden="true">
      {/* glow under the stage */}
      <div className="absolute left-1/2 top-[55%] h-56 w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/30 blur-[80px] dark:bg-brand/20" />

      {/* tilted terminal */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-[-4%] bottom-0 top-0 [perspective:1100px]"
      >
        <motion.div
          style={{ rotateX, rotateY, transformOrigin: '50% 100%' }}
          className="stage-fade relative h-full w-full overflow-hidden rounded-[28px] border border-cream/10 bg-night text-cream shadow-[0_40px_100px_rgba(28,21,16,0.35)] dark:bg-band-card"
        >
          <div className="flex items-center justify-between gap-3 border-b border-cream/10 px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-brand" />
              <span className="h-2.5 w-2.5 rounded-full bg-cream/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-cream/25" />
            </div>
            <PipelineSteps />
          </div>

          <div className="log-fade relative h-full overflow-hidden px-4 pt-3 font-mono text-[11px] leading-[2] sm:text-xs">
            <ul className="animate-log">
              {lines.map(([tag, text], i) => (
                <li key={i} className="flex gap-2 whitespace-nowrap">
                  <span className="text-cream/30">{String(9 + Math.floor(i / 6)).padStart(2, '0')}:{String((i * 7) % 60).padStart(2, '0')}</span>
                  <span className="w-[4.5rem] shrink-0 text-brand">[{tag}]</span>
                  <span className="truncate text-cream/75">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </motion.div>

      {featuredProjects.map((p, i) => (
        <MetricCard key={p.title} project={p} layout={cardLayout[i % cardLayout.length]} sx={sx} sy={sy} index={i} />
      ))}
    </div>
  )
}
