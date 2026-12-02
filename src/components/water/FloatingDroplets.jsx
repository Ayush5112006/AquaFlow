import { motion, useReducedMotion } from 'framer-motion'
import { useId } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { cn } from '../../utils/cn'

const DROPLET_PRESETS = [
  { id: 'd1', top: '12%', left: '8%', size: 16, delay: 0, duration: 5.2, mobile: true },
  { id: 'd2', top: '22%', right: '10%', size: 13, delay: 0.8, duration: 6.0, mobile: true },
  { id: 'd3', bottom: '18%', left: '14%', size: 14, delay: 1.4, duration: 5.6, mobile: true },
  { id: 'd4', bottom: '24%', right: '8%', size: 18, delay: 1.9, duration: 6.4, mobile: false },
  { id: 'd5', top: '48%', left: '5%', size: 11, delay: 1.1, duration: 5.8, mobile: false },
  { id: 'd6', top: '54%', right: '6%', size: 12, delay: 2.3, duration: 6.2, mobile: false },
]

const BUBBLE_PRESETS = [
  { id: 'b1', bottom: '14%', left: '24%', size: 10, delay: '0.4s', mobile: true },
  { id: 'b2', top: '34%', right: '18%', size: 9, delay: '1.8s', mobile: false },
  { id: 'b3', bottom: '28%', right: '22%', size: 11, delay: '2.9s', mobile: false },
]

const CONDENSATION_PRESETS = [
  { id: 'c1', top: '16%', left: '19%', size: 5, mobile: true },
  { id: 'c2', top: '30%', right: '15%', size: 6, mobile: true },
  { id: 'c3', bottom: '14%', left: '34%', size: 5, mobile: false },
  { id: 'c4', bottom: '22%', right: '30%', size: 6, mobile: false },
]

/**
 * Curated, minimal floating water droplets, micro-bubbles, and condensation specks.
 * Intentionally sparse and mobile-optimized to maintain an editorial luxury aesthetic.
 */
export function FloatingDroplets({
  density = 'minimal',
  includeBubbles = true,
  includeCondensation = true,
  tone = 'light',
  className,
}) {
  const rawId = useId().replace(/:/g, '')
  const isMobile = useMediaQuery('(max-width: 767px)')
  const prefersReducedMotion = useReducedMotion()
  const isDark = tone === 'dark'

  const dropGradId = `float-drop-${rawId}`

  const visibleDrops = DROPLET_PRESETS.filter((item, index) => {
    if (isMobile && !item.mobile) return false
    if (density === 'minimal' && index > 3) return false
    return true
  })

  const visibleBubbles = includeBubbles
    ? BUBBLE_PRESETS.filter((item) => !(isMobile && !item.mobile))
    : []

  const visibleCondensation = includeCondensation
    ? CONDENSATION_PRESETS.filter((item) => !(isMobile && !item.mobile))
    : []

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden select-none',
        className,
      )}
    >
      {/* Shared SVG gradient definition for dimensional droplets */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <radialGradient id={dropGradId} cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="48%" stopColor="#D8F0FF" stopOpacity="0.72" />
            <stop offset="100%" stopColor={isDark ? '#80E5D6' : '#00AFA5'} stopOpacity="0.45" />
          </radialGradient>
        </defs>
      </svg>

      {/* Translucent Tear/Bead Water Droplets */}
      {visibleDrops.map((drop) => (
        <motion.svg
          key={drop.id}
          viewBox="0 0 24 30"
          width={drop.size}
          height={Math.round(drop.size * 1.25)}
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -7, 0] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: drop.duration,
                  delay: drop.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
          style={{
            top: drop.top,
            bottom: drop.bottom,
            left: drop.left,
            right: drop.right,
          }}
          className="absolute drop-shadow-[0_4px_8px_rgba(6,59,70,0.12)]"
        >
          <path
            d="M12 2C12 2 21 12.6 21 18.6C21 23.7915 16.9706 28 12 28C7.02944 28 3 23.7915 3 18.6C3 12.6 12 2 12 2Z"
            fill={`url(#${dropGradId})`}
          />
          <path
            d="M7.5 18.5C7.5 21.2 9.4 23.4 11.8 23.6"
            stroke="#FFFFFF"
            strokeOpacity="0.85"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
        </motion.svg>
      ))}

      {/* Subtle Rising Micro-Bubbles */}
      {visibleBubbles.map((bubble) => (
        <span
          key={bubble.id}
          style={{
            width: bubble.size,
            height: bubble.size,
            top: bubble.top,
            bottom: bubble.bottom,
            left: bubble.left,
            right: bubble.right,
            animationDelay: bubble.delay,
          }}
          className={cn(
            'animate-bubble-rise absolute rounded-full border backdrop-blur-[1px]',
            isDark
              ? 'border-fresh-mint/45 bg-pure-white/10'
              : 'border-aqua-teal/35 bg-water-blue/45',
          )}
        />
      ))}

      {/* Subtle Condensation Beads */}
      {visibleCondensation.map((speck) => (
        <span
          key={speck.id}
          style={{
            width: speck.size,
            height: speck.size,
            top: speck.top,
            bottom: speck.bottom,
            left: speck.left,
            right: speck.right,
          }}
          className={cn(
            'absolute rounded-full',
            isDark
              ? 'bg-fresh-mint/40 ring-1 ring-pure-white/20'
              : 'bg-pure-white/85 ring-1 ring-aqua-teal/25 shadow-[0_1px_4px_rgba(0,175,165,0.18)]',
          )}
        />
      ))}
    </div>
  )
}
