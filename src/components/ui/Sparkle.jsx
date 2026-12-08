// The little three-stroke accent that follows headings in the design.
export function Sparkle({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`inline-block w-[0.32em] h-[0.32em] align-top -ml-[0.02em] ${className}`}>
      <g stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" fill="none">
        <path d="M13 2.5v6.5" />
        <path d="M3.5 9.5l6 3" />
        <path d="M21.5 11l-6.5 2.5" />
      </g>
    </svg>
  )
}

// Four-point star used in the marquee and hero chips.
export function Star({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />
    </svg>
  )
}
