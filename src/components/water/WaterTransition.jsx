import { useEffect, useId, useRef } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { cn } from '../../utils/cn'
import { gsap } from '../../utils/gsapConfig'
import { WaterWave } from './WaterWave'
import { WATER_SURFACE_HEX } from './waterTheme'

const TRANSITION_DROPLETS = [
  { id: 'td1', left: '9%', top: '22%', size: 12, delay: '0s', mobile: true },
  { id: 'td2', right: '11%', top: '18%', size: 14, delay: '0.9s', mobile: true },
  { id: 'td3', left: '26%', bottom: '20%', size: 10, delay: '1.6s', mobile: false },
  { id: 'td4', right: '24%', bottom: '24%', size: 11, delay: '2.1s', mobile: false },
]

const TRANSITION_BUBBLES = [
  { id: 'tb1', left: '16%', bottom: '18%', size: 8, delay: '0.3s', mobile: true },
  { id: 'tb2', right: '17%', bottom: '22%', size: 9, delay: '1.4s', mobile: true },
  { id: 'tb3', left: '46%', bottom: '14%', size: 7, delay: '2.2s', mobile: false },
]

/**
 * Reusable section-to-section water transition combining:
 * - Animated SVG wave dividers (`WaterWave`)
 * - Flowing organic liquid shapes
 * - Soft concentric water ripples
 * - Curated edge floating droplets & bubbles (mobile-optimized)
 * - Lightweight GSAP scroll-triggered water reveal (without blocking scroll)
 */
export function WaterTransition({
  from = 'white',
  to = 'ice',
  variant = 'liquid',
  size = 'md',
  flip = false,
  showDroplets = false,
  showBubbles = false,
  showRipple = false,
  revealOnScroll = true,
  className,
}) {
  const rootRef = useRef(null)
  const rawId = useId().replace(/:/g, '')
  const isMobile = useMediaQuery('(max-width: 767px)')

  const isOceanSide = from === 'ocean' || to === 'ocean'
  const fromColor = WATER_SURFACE_HEX[from] || WATER_SURFACE_HEX.white
  const liquidGradId = `water-trans-liquid-${rawId}`
  const dropGradId = `water-trans-drop-${rawId}`

  useEffect(() => {
    if (!revealOnScroll) return undefined
    const el = rootRef.current
    if (!el) return undefined

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    const ctx = gsap.context(() => {
      gsap.from('[data-water-reveal]', {
        opacity: 0,
        y: 12,
        duration: 0.75,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [revealOnScroll])

  const visibleDroplets = showDroplets
    ? TRANSITION_DROPLETS.filter((d) => !(isMobile && !d.mobile))
    : []

  const visibleBubbles = showBubbles
    ? TRANSITION_BUBBLES.filter((b) => !(isMobile && !b.mobile))
    : []

  const waveVariant =
    variant === 'ocean-crest'
      ? 'crest'
      : variant === 'ripple'
        ? 'gentle'
        : 'layered'

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-testid="water-transition"
      data-from={from}
      data-to={to}
      style={{ backgroundColor: fromColor }}
      className={cn(
        'pointer-events-none relative w-full overflow-hidden select-none leading-none -my-px',
        className,
      )}
    >
      {/* Smooth Aqua Colour Transition Mist */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: isOceanSide
            ? 'radial-gradient(60% 90% at 50% 50%, rgba(0, 175, 165, 0.14) 0%, transparent 72%)'
            : 'radial-gradient(60% 90% at 50% 50%, rgba(128, 229, 214, 0.22) 0%, transparent 72%)',
        }}
      />

      {/* Animated Organic Liquid Shape Ribbon */}
      {(variant === 'liquid' || variant === 'ocean-crest') && (
        <svg
          data-water-reveal
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="animate-liquid-sway pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          <defs>
            <linearGradient id={liquidGradId} x1="0" y1="0" x2="1440" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D8F0FF" stopOpacity="0" />
              <stop offset="35%" stopColor="#80E5D6" stopOpacity={isOceanSide ? '0.26' : '0.35'} />
              <stop offset="70%" stopColor="#00AFA5" stopOpacity={isOceanSide ? '0.24' : '0.22'} />
              <stop offset="100%" stopColor="#E9FAF7" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M120,64 C320,24 520,88 740,56 C960,24 1140,84 1340,48 C1220,76 1020,56 800,80 C560,104 340,52 120,64 Z"
            fill={`url(#${liquidGradId})`}
          />
        </svg>
      )}

      {/* Subtle Water Ripple Transition */}
      {(showRipple || variant === 'ripple') && (
        <div
          data-water-reveal
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        >
          <span
            className={cn(
              'animate-ripple-pulse h-12 w-56 rounded-[100%] border sm:h-16 sm:w-80',
              isOceanSide
                ? 'border-fresh-mint/35 bg-aqua-teal/10'
                : 'border-aqua-teal/28 bg-water-blue/25',
            )}
          />
          {!isMobile && (
            <span
              className={cn(
                'animate-ripple-pulse absolute h-8 w-36 rounded-[100%] border sm:h-11 sm:w-52',
                isOceanSide ? 'border-water-blue/35' : 'border-fresh-mint/45',
              )}
              style={{ animationDelay: '1.6s' }}
            />
          )}
        </div>
      )}

      {/* Primary Animated SVG Wave Divider */}
      <WaterWave
        from={from}
        to={to}
        variant={waveVariant}
        size={size}
        flip={flip}
      />

      {/* Curated Sparse Floating Droplets & Rising Micro-Bubbles */}
      {(visibleDroplets.length > 0 || visibleBubbles.length > 0) && (
        <div data-water-reveal className="pointer-events-none absolute inset-0 z-20">
          {visibleDroplets.length > 0 && (
            <svg width="0" height="0" className="absolute">
              <defs>
                <radialGradient id={dropGradId} cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#D8F0FF" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#00AFA5" stopOpacity="0.45" />
                </radialGradient>
              </defs>
            </svg>
          )}

          {visibleDroplets.map((drop) => (
            <svg
              key={drop.id}
              viewBox="0 0 24 30"
              width={drop.size}
              height={Math.round(drop.size * 1.25)}
              style={{
                top: drop.top,
                bottom: drop.bottom,
                left: drop.left,
                right: drop.right,
                animationDelay: drop.delay,
              }}
              className="animate-droplet-float absolute drop-shadow-[0_2px_6px_rgba(6,59,70,0.14)]"
            >
              <path
                d="M12 2C12 2 21 12.6 21 18.6C21 23.7915 16.9706 28 12 28C7.02944 28 3 23.7915 3 18.6C3 12.6 12 2 12 2Z"
                fill={`url(#${dropGradId})`}
              />
            </svg>
          ))}

          {visibleBubbles.map((bubble) => (
            <span
              key={bubble.id}
              style={{
                width: bubble.size,
                height: bubble.size,
                left: bubble.left,
                right: bubble.right,
                bottom: bubble.bottom,
                animationDelay: bubble.delay,
              }}
              className={cn(
                'animate-bubble-rise absolute rounded-full border',
                isOceanSide
                  ? 'border-fresh-mint/45 bg-pure-white/10'
                  : 'border-aqua-teal/35 bg-water-blue/50',
              )}
            />
          ))}
        </div>
      )}
    </div>
  )
}
