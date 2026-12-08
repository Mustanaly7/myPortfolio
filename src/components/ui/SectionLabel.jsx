// "●● About Me" label: two overlapping dots (ink + orange) before the text.
export function SectionLabel({ children, onDark = false, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-2 text-sm font-medium ${onDark ? 'text-cream' : 'text-ink'} ${className}`}>
      <span className="relative flex items-center" aria-hidden="true">
        <span className={`h-3.5 w-3.5 rounded-full ${onDark ? 'bg-cream' : 'bg-ink'}`} />
        <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-brand" />
      </span>
      {children}
    </div>
  )
}
