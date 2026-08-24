import { Link } from 'react-router-dom'

/**
 * Button variants from design doc §6.
 *
 * `primary` is a gold fill with INK text, never cream — cream-on-gold is
 * ~2.5:1 and fails AA, ink-on-gold is ~5.2:1 and passes (§10).
 */
const VARIANTS = {
  primary: 'bg-gold text-ink hover:bg-gold-light',
  secondary: 'border border-ink text-ink hover:bg-ink hover:text-cream-on-dark',
  onDark:
    'border border-cream-on-dark text-cream-on-dark hover:bg-gold hover:text-ink hover:border-gold',
}

const BASE =
  'text-button inline-flex items-center justify-center rounded-md px-8 py-[14px] uppercase transition-colors duration-200 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold'

export default function Button({
  variant = 'primary',
  to,
  href,
  className = '',
  children,
  ...rest
}) {
  const classes = `${BASE} ${VARIANTS[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}

/**
 * Text link with the gold underline that slides in from the left (§6, §9).
 * Used for the hero CTAs and inline "read more" links.
 */
export function UnderlineLink({ to, tone = 'light', className = '', children, ...rest }) {
  const color = tone === 'dark' ? 'text-cream-on-dark' : 'text-ink'

  return (
    <Link
      to={to}
      className={`text-button group relative inline-block uppercase ${color} focus-visible:outline-gold focus-visible:outline-2 focus-visible:outline-offset-4 ${className}`}
      {...rest}
    >
      {children}
      <span
        aria-hidden="true"
        className="bg-gold absolute -bottom-2 left-0 h-px w-full origin-left scale-x-100 transition-transform duration-[250ms] ease-out motion-safe:scale-x-0 motion-safe:group-hover:scale-x-100 motion-safe:group-focus-visible:scale-x-100"
      />
    </Link>
  )
}
