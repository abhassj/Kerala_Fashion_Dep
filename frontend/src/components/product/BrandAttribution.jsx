/**
 * Brand Attribution Tag — design doc §6.1, PRD §7.9.
 *
 * A byline, not a badge. No gold, no fill, no border, no uppercase. Manrope
 * 400 at 12–13px in `--kf-muted`, deliberately quieter than the product name
 * above it so attribution reads as metadata rather than as a promotion.
 *
 * Sitting in `--kf-muted` rather than gold also keeps it clear of the
 * gold-on-cream contrast problem entirely (§10).
 *
 * The doc specifies two lengths: "Sold by X" where there's room (Collections
 * grid), shortening to "by X" in tighter layouts (the Home carousel). Position
 * is identical either way — directly below the product name, above the price.
 */
export default function BrandAttribution({ brand, variant = 'full', className = '' }) {
  return (
    <p className={`text-muted mt-1 text-[13px] leading-snug font-normal ${className}`}>
      {variant === 'short' ? 'by' : 'Sold by'} {brand}
    </p>
  )
}
