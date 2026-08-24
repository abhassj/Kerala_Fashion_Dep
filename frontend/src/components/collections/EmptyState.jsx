import KasavuLine from '@/components/ui/KasavuLine'
import Button from '@/components/ui/Button'

/**
 * Shown when the filters match nothing.
 *
 * Built from a `--kf-sand` block rather than a grey box or a bare line of text,
 * so even the dead end stays on-palette (design doc §7).
 */
export default function EmptyState({ onClearAll }) {
  return (
    <div className="bg-sand/40 px-gutter lg:px-gutter-lg py-section flex flex-col items-center text-center">
      <div aria-hidden="true" className="bg-sand h-24 w-20" />

      <h2 className="text-h2 font-display text-ink mt-10">Nothing matches that combination</h2>
      <KasavuLine className="mt-6" />

      <p className="text-body text-muted mt-6 max-w-md">
        The catalogue is still small while we onboard more of our partner brands. Try widening the
        price range, or clearing a filter or two.
      </p>

      <Button variant="secondary" onClick={onClearAll} className="mt-10">
        Clear all filters
      </Button>
    </div>
  )
}
