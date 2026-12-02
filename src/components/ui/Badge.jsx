import { cn } from '../../utils/cn'

const TONE_MAP = {
  ice: 'bg-ice-white text-ocean-deep border border-aqua-teal/25',
  water: 'bg-water-blue/75 text-ocean-deep border border-ocean-deep/10',
  aqua: 'bg-aqua-teal/12 text-ocean-deep border border-aqua-teal/30',
  mint: 'bg-fresh-mint/25 text-ocean-deep border border-fresh-mint/50',
  ocean: 'bg-ocean-deep text-ice-white border border-ocean-deep',
  glassLight: 'bg-pure-white/12 text-ice-white border border-fresh-mint/25 backdrop-blur-md',
}

/**
 * Compact pill badge for category tags, purity metrics, and status markers.
 */
export function Badge({
  children,
  tone = 'ice',
  dot = false,
  icon: Icon = null,
  className,
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide',
        TONE_MAP[tone] || TONE_MAP.ice,
        className,
      )}
    >
      {dot && (
        <span
          className={cn(
            'h-2 w-2 rounded-full',
            tone === 'ocean' || tone === 'glassLight' ? 'bg-fresh-mint' : 'bg-aqua-teal',
          )}
          aria-hidden="true"
        />
      )}
      {Icon && (
        <Icon
          className={cn(
            'h-3.5 w-3.5 shrink-0',
            tone === 'ocean' || tone === 'glassLight' ? 'text-fresh-mint' : 'text-[#007A74]',
          )}
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </span>
  )
}
