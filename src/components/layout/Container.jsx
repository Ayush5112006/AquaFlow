import { cn } from '../../utils/cn'

const CONTAINER_SIZES = {
  narrow: 'max-w-4xl',
  default: 'max-w-7xl',
  wide: 'max-w-[1440px]',
  full: 'max-w-full',
}

/**
 * Centered responsive content container with consistent horizontal gutters.
 */
export function Container({
  as: Component = 'div',
  size = 'default',
  className,
  children,
  ...rest
}) {
  return (
    <Component
      className={cn(
        'mx-auto w-full px-5 sm:px-8 lg:px-12',
        CONTAINER_SIZES[size] || CONTAINER_SIZES.default,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  )
}
