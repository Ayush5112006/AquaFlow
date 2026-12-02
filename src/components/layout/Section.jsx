import { cn } from '../../utils/cn'

const SURFACE_STYLES = {
  white: 'bg-pure-white text-ocean-deep',
  ice: 'bg-ice-white text-ocean-deep',
  water: 'bg-water-blue text-ocean-deep',
  mist: 'bg-aqua-mist text-ocean-deep',
  hero: 'bg-water-hero text-ocean-deep',
  ocean: 'bg-ocean-gradient text-pure-white',
}

const SPACING_STYLES = {
  none: 'py-0',
  sm: 'py-12 sm:py-16',
  md: 'py-16 sm:py-20 lg:py-24',
  lg: 'py-16 sm:py-24 lg:py-28',
  xl: 'py-24 sm:py-32 lg:py-36',
}

/**
 * Semantic page section managing vertical rhythm and ocean/aqua surface theming.
 */
export function Section({
  as: Component = 'section',
  id,
  surface = 'white',
  spacing = 'lg',
  className,
  children,
  ...rest
}) {
  return (
    <Component
      id={id}
      className={cn(
        'relative overflow-x-clip',
        SURFACE_STYLES[surface] || SURFACE_STYLES.white,
        SPACING_STYLES[spacing] || SPACING_STYLES.lg,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  )
}
