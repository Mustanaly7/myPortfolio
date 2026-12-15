import { FaArrowRight } from 'react-icons/fa6'

const variants = {
  // orange pill + dark arrow circle
  solid: {
    pill: 'bg-brand text-night border-brand hover:bg-brand-600 hover:border-brand-600',
    circle: 'bg-night text-cream',
  },
  // transparent pill with ink border (on cream sections)
  outline: {
    pill: 'bg-transparent text-ink border-ink hover:bg-ink hover:text-canvas',
    circle: 'bg-ink text-canvas',
  },
  // transparent pill with orange border (on dark bands)
  outlineDark: {
    pill: 'bg-transparent text-cream border-brand hover:bg-brand hover:text-night',
    circle: 'bg-cream text-night',
  },
}

/**
 * Pill-shaped link with an optional round arrow at the end, as in the design.
 * External links open in a new tab automatically.
 */
export function PillButton({
  href,
  children,
  variant = 'solid',
  arrow = true,
  size = 'md',
  icon: Icon = FaArrowRight,
  className = '',
  ...rest
}) {
  const v = variants[variant]
  const external = /^https?:/.test(href)
  const sizes = {
    md: 'text-sm pl-5 pr-1.5 py-1.5 gap-3',
    lg: 'text-lg pl-7 pr-2 py-2 gap-4',
    responsive: 'text-sm pl-4 pr-1 py-1 gap-2 min-[375px]:text-base min-[375px]:pl-6 min-[375px]:pr-1.5 min-[375px]:py-1.5 min-[375px]:gap-3 sm:text-lg sm:pl-7 sm:pr-2 sm:py-2 sm:gap-4',
  }[size]
  const circle = { md: 'h-8 w-8', lg: 'h-10 w-10', responsive: 'h-8 w-8 min-[375px]:h-9 min-[375px]:w-9 sm:h-10 sm:w-10' }[size]

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
      className={`group inline-flex items-center rounded-full border-2 font-semibold transition-all duration-300 ${sizes} ${v.pill} ${arrow ? '' : (size === 'md' ? 'pr-5' : 'pr-7')} ${className}`}
    >
      <span className={arrow ? '' : 'py-1.5'}>{children}</span>
      {arrow && (
        <span className={`flex items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${circle} ${v.circle}`}>
          <Icon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-rotate-45" />
        </span>
      )}
    </a>
  )
}
