import { FaArrowRight } from 'react-icons/fa6'

// Serrated round "READY TO WORK" seal with rotating text, from the design.
const TEETH = 22
const seal = Array.from({ length: TEETH * 2 }, (_, i) => {
  const r = i % 2 === 0 ? 50 : 46
  const a = (Math.PI * i) / TEETH
  return `${(50 + r * Math.sin(a)).toFixed(2)},${(50 - r * Math.cos(a)).toFixed(2)}`
}).join(' ')

export function HireBadge({ className = '' }) {
  return (
    <a href="#contact" aria-label="Ready to work — go to contact" className={`group relative block h-28 w-28 ${className}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <polygon points={seal} className="fill-night dark:fill-band-card" />
      </svg>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id="hire-circle" d="M50,50 m-31,0 a31,31 0 1,1 62,0 a31,31 0 1,1 -62,0" />
        </defs>
        <text className="fill-cream font-display text-[8.5px] font-bold uppercase">
          <textPath href="#hire-circle" textLength="192" lengthAdjust="spacing">Ready to Work ✦ Ready to Work ✦ </textPath>
        </text>
      </svg>
      <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-night transition-transform duration-300 group-hover:scale-110">
        <FaArrowRight className="h-3.5 w-3.5 -rotate-45" />
      </span>
    </a>
  )
}
