import { cn } from '../../utils/cn'

const COLS_MAP = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
}

const GAP_MAP = {
  sm: 'gap-4',
  md: 'gap-6',
  lg: 'gap-8 lg:gap-10',
  xl: 'gap-10 lg:gap-14',
}

const ALIGN_MAP = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
}

/**
 * Responsive multi-column grid wrapper with standardized breakpoints and gaps.
 */
export function Grid({
  cols = 3,
  gap = 'lg',
  align = 'stretch',
  className,
  children,
  ...rest
}) {
  return (
    <div
      className={cn(
        'grid',
        COLS_MAP[cols] || COLS_MAP[3],
        GAP_MAP[gap] || GAP_MAP.lg,
        ALIGN_MAP[align] || ALIGN_MAP.stretch,
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
