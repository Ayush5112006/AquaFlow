import { cn } from '../../utils/cn'

const TONE_CLASSES = {
  default: 'text-ocean-deep',
  muted: 'text-ocean-deep/75',
  subtle: 'text-ocean-deep/70',
  light: 'text-pure-white',
  lightMuted: 'text-ice-white/85',
  aqua: 'text-[#007A74]',
  mint: 'text-fresh-mint',
  gradient: 'text-gradient-aqua',
  gradientLight: 'text-gradient-mint',
}

const ALIGN_CLASSES = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

/**
 * Large editorial hero and primary page display heading.
 */
export function DisplayHeading({
  as: Component = 'h1',
  variant = 'hero',
  tone = 'default',
  align = 'left',
  className,
  children,
  ...rest
}) {
  const variantClass = variant === 'h1' ? 'type-h1' : 'type-hero'

  return (
    <Component
      className={cn(
        variantClass,
        TONE_CLASSES[tone] || TONE_CLASSES.default,
        ALIGN_CLASSES[align] || ALIGN_CLASSES.left,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  )
}

/**
 * Structured section and card heading supporting levels 1 through 4.
 */
export function Heading({
  level = 2,
  as,
  tone = 'default',
  align = 'left',
  className,
  children,
  ...rest
}) {
  const safeLevel = [1, 2, 3, 4].includes(level) ? level : 2
  const Component = as || `h${safeLevel}`
  const levelClass = `type-h${safeLevel}`

  return (
    <Component
      className={cn(
        levelClass,
        TONE_CLASSES[tone] || TONE_CLASSES.default,
        ALIGN_CLASSES[align] || ALIGN_CLASSES.left,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  )
}

/**
 * Body, lead, and caption text component paired with brand tones.
 */
export function Text({
  as: Component = 'p',
  variant = 'body',
  tone = 'muted',
  align = 'left',
  className,
  children,
  ...rest
}) {
  const variantMap = {
    lead: 'type-lead',
    body: 'type-body',
    small: 'type-small',
  }

  return (
    <Component
      className={cn(
        variantMap[variant] || variantMap.body,
        TONE_CLASSES[tone] || TONE_CLASSES.muted,
        ALIGN_CLASSES[align] || ALIGN_CLASSES.left,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  )
}

/**
 * Uppercase tracking eyebrow label with optional leading Aqua Teal indicator rule.
 */
export function Eyebrow({
  tone = 'aqua',
  withLine = true,
  className,
  children,
  ...rest
}) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2.5 type-eyebrow',
        TONE_CLASSES[tone] || TONE_CLASSES.aqua,
        className,
      )}
      {...rest}
    >
      {withLine && (
        <span
          aria-hidden="true"
          className={cn(
            'inline-block h-0.5 w-6 rounded-full',
            tone === 'mint' || tone === 'light' ? 'bg-fresh-mint' : 'bg-aqua-teal',
          )}
        />
      )}
      <span>{children}</span>
    </div>
  )
}

/**
 * Monospace technical specification readout for bottle volumes, pH, and logistics metrics.
 */
export function SpecText({
  as: Component = 'span',
  tone = 'default',
  className,
  children,
  ...rest
}) {
  return (
    <Component
      className={cn(
        'type-spec',
        TONE_CLASSES[tone] || TONE_CLASSES.default,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  )
}
