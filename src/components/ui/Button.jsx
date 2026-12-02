import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'

const VARIANT_STYLES = {
  primary:
    'bg-ocean-deep text-pure-white border border-ocean-deep shadow-water-md shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-[#084B59] hover:shadow-water-lg',
  aqua:
    'bg-[#007B75] text-pure-white border border-[#007B75] shadow-aqua-glow shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#006963]',
  mint:
    'bg-fresh-mint text-ocean-deep border border-fresh-mint shadow-water-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] hover:bg-[#95EDE0]',
  secondary:
    'bg-ice-white text-ocean-deep border border-ocean-deep/12 shadow-water-sm hover:bg-water-blue/75 hover:border-aqua-teal/40',
  outline:
    'bg-transparent text-ocean-deep border border-ocean-deep/25 hover:border-ocean-deep hover:bg-ocean-deep hover:text-pure-white',
  outlineLight:
    'bg-pure-white/8 text-pure-white border border-pure-white/30 backdrop-blur-sm hover:bg-pure-white/16 hover:border-fresh-mint',
  ghost:
    'bg-transparent text-ocean-deep border border-transparent hover:bg-ice-white',
}

const SIZE_STYLES = {
  sm: 'h-9 px-4 text-xs gap-1.5 rounded-full',
  md: 'h-11 px-6 text-sm gap-2 rounded-full',
  lg: 'h-13 px-7 text-base gap-2.5 rounded-full',
  xl: 'h-14 px-9 text-base gap-3 rounded-full',
}

const SHEEN_VARIANTS = new Set(['primary', 'aqua', 'mint'])

/**
 * Reusable action button supporting React Router links, external anchors,
 * Lucide icons, loading states, and subtle water-sheen hover motion.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  leftIcon: LeftIcon = null,
  rightIcon: RightIcon = null,
  fullWidth = false,
  loading = false,
  disabled = false,
  to,
  href,
  type = 'button',
  className,
  onClick,
  ...rest
}) {
  const isDisabled = disabled || loading

  const classes = cn(
    'relative inline-flex items-center justify-center font-display font-semibold tracking-tight whitespace-nowrap select-none overflow-hidden transition-all duration-300 cursor-pointer group',
    VARIANT_STYLES[variant] || VARIANT_STYLES.primary,
    SIZE_STYLES[size] || SIZE_STYLES.md,
    fullWidth && 'w-full',
    isDisabled && 'pointer-events-none opacity-55',
    className,
  )

  const innerContent = (
    <>
      {SHEEN_VARIANTS.has(variant) && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-pure-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
      )}
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" strokeWidth={1.9} aria-hidden="true" />
      ) : (
        LeftIcon && (
          <LeftIcon
            className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5"
            strokeWidth={1.9}
            aria-hidden="true"
          />
        )
      )}
      <span className="relative z-10">{children}</span>
      {!loading && RightIcon && (
        <RightIcon
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
          strokeWidth={1.9}
          aria-hidden="true"
        />
      )}
    </>
  )

  if (to && !isDisabled) {
    return (
      <motion.div
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        className={cn('inline-flex', fullWidth && 'w-full')}
      >
        <Link to={to} onClick={onClick} className={classes} {...rest}>
          {innerContent}
        </Link>
      </motion.div>
    )
  }

  if (href && !isDisabled) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        className={classes}
        {...rest}
      >
        {innerContent}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      whileHover={isDisabled ? undefined : { y: -1 }}
      whileTap={isDisabled ? undefined : { scale: 0.98 }}
      className={classes}
      {...rest}
    >
      {innerContent}
    </motion.button>
  )
}

/**
 * Circular or rounded square icon button for navigation controls and compact actions.
 */
export function IconButton({
  icon: Icon,
  label,
  variant = 'secondary',
  size = 'md',
  className,
  ...rest
}) {
  const iconSizes = {
    sm: 'h-9 w-9',
    md: 'h-11 w-11',
    lg: 'h-12 w-12',
  }

  return (
    <motion.button
      type="button"
      aria-label={label}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        'inline-flex items-center justify-center rounded-full transition-colors duration-200 cursor-pointer',
        VARIANT_STYLES[variant] || VARIANT_STYLES.secondary,
        iconSizes[size] || iconSizes.md,
        className,
      )}
      {...rest}
    >
      {Icon && <Icon className="h-5 w-5" aria-hidden="true" />}
    </motion.button>
  )
}
