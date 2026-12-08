export function Logo({ name = 'Mustansir' }) {
  return (
    <a href="#hero" className="flex items-center gap-2.5" aria-label={`${name} — back to top`}>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-display text-lg font-extrabold text-night">
        M
      </span>
      <span className="font-display text-lg font-bold text-cream">
        {name}<span className="text-brand">.</span>
      </span>
    </a>
  )
}
