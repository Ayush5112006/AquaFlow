import { useEffect, useId, useRef } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { cn } from '../../utils/cn'
import { gsap } from '../../utils/gsapConfig'

const CROWN_DROPLETS = [
  { cx: 92, cy: 112, r: 5.5, desktopOnly: false },
  { cx: 146, cy: 62, r: 4.2, desktopOnly: false },
  { cx: 288, cy: 50, r: 5.0, desktopOnly: false },
  { cx: 344, cy: 96, r: 3.8, desktopOnly: true },
  { cx: 218, cy: 36, r: 3.4, desktopOnly: true },
]

const RIBBON_DROPLETS = [
  { cx: 118, cy: 108, r: 4.5, desktopOnly: false },
  { cx: 244, cy: 84, r: 5.2, desktopOnly: false },
  { cx: 318, cy: 144, r: 3.6, desktopOnly: true },
  { cx: 176, cy: 158, r: 3.2, desktopOnly: true },
]

const BURST_DROPLETS = [
  { cx: 74, cy: 132, r: 4.5, desktopOnly: false },
  { cx: 132, cy: 68, r: 5.4, desktopOnly: false },
  { cx: 294, cy: 64, r: 4.8, desktopOnly: false },
  { cx: 356, cy: 136, r: 3.8, desktopOnly: true },
]

/**
 * Reusable SVG + GSAP water splash visual with flowing liquid ribbons,
 * translucent droplet beads, and soft concentric ripples.
 */
export function WaterSplash({
  variant = 'crown',
  trigger = 'scroll',
  intensity = 'subtle',
  tone = 'light',
  className,
}) {
  const containerRef = useRef(null)
  const rawId = useId().replace(/:/g, '')
  const isMobile = useMediaQuery('(max-width: 767px)')
  const isDark = tone === 'dark'

  useEffect(() => {
    if (trigger === 'always') return undefined
    const el = containerRef.current
    if (!el) return undefined

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    const ctx = gsap.context(() => {
      const animProps = {
        opacity: 0,
        scale: 0.93,
        y: 16,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }

      if (trigger === 'scroll') {
        gsap.from('[data-splash-layer]', {
          ...animProps,
          stagger: 0.1,
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        })
      } else {
        gsap.from('[data-splash-layer]', {
          ...animProps,
          stagger: 0.1,
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [trigger])

  const gradientPrimaryId = `splash-primary-${rawId}`
  const gradientRibbonId = `splash-ribbon-${rawId}`
  const gradientDropId = `splash-drop-${rawId}`
  const gradientRippleId = `splash-ripple-${rawId}`

  const opacityFactor = intensity === 'medium' ? 1 : 0.78
  const filterDroplets = (items) =>
    items.filter((item) => !(isMobile && item.desktopOnly))

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none select-none overflow-hidden',
        className,
      )}
    >
      <svg
        viewBox="0 0 420 320"
        fill="none"
        className="h-full w-full"
        style={{ opacity: opacityFactor }}
      >
        <defs>
          <linearGradient id={gradientPrimaryId} x1="40" y1="30" x2="380" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isDark ? '#E9FAF7' : '#D8F0FF'} stopOpacity="0.82" />
            <stop offset="52%" stopColor="#80E5D6" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#00AFA5" stopOpacity="0.34" />
          </linearGradient>

          <linearGradient id={gradientRibbonId} x1="20" y1="220" x2="400" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isDark ? '#80E5D6' : '#00AFA5'} stopOpacity="0.16" />
            <stop offset="48%" stopColor={isDark ? '#FFFFFF' : '#80E5D6'} stopOpacity="0.58" />
            <stop offset="100%" stopColor="#D8F0FF" stopOpacity="0.22" />
          </linearGradient>

          <radialGradient id={gradientDropId} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="45%" stopColor="#D8F0FF" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#00AFA5" stopOpacity="0.44" />
          </radialGradient>

          <radialGradient id={gradientRippleId} cx="50%" cy="50%" r="50%">
            <stop offset="55%" stopColor="#80E5D6" stopOpacity="0" />
            <stop offset="86%" stopColor={isDark ? '#80E5D6' : '#00AFA5'} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#D8F0FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {variant === 'crown' && (
          <g>
            {/* Soft concentric water ripples */}
            <ellipse
              data-splash-layer
              cx="210"
              cy="258"
              rx="156"
              ry="28"
              fill={`url(#${gradientRippleId})`}
              className="animate-ripple-pulse"
            />
            <ellipse
              data-splash-layer
              cx="210"
              cy="258"
              rx="114"
              ry="19"
              stroke={isDark ? '#80E5D6' : '#00AFA5'}
              strokeOpacity="0.24"
              strokeWidth="1.4"
            />

            {/* Sweeping translucent crown ribbons */}
            <path
              data-splash-layer
              d="M66 248C54 188 92 126 154 96C124 134 114 184 134 242C108 244 86 247 66 248Z"
              fill={`url(#${gradientPrimaryId})`}
            />
            <path
              data-splash-layer
              d="M354 248C366 186 328 124 266 94C296 132 306 182 286 242C312 244 334 247 354 248Z"
              fill={`url(#${gradientPrimaryId})`}
            />
            <path
              data-splash-layer
              d="M110 252C116 196 158 148 210 132C262 148 304 196 310 252C264 244 156 244 110 252Z"
              fill={`url(#${gradientRibbonId})`}
              opacity="0.55"
            />

            {/* Crisp specular highlight curves along liquid edges */}
            <path
              data-splash-layer
              d="M84 224C86 176 112 134 148 106"
              stroke="#FFFFFF"
              strokeOpacity="0.72"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              data-splash-layer
              d="M336 224C334 176 308 134 272 106"
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {filterDroplets(CROWN_DROPLETS).map((drop, index) => (
              <circle
                key={index}
                data-splash-layer
                cx={drop.cx}
                cy={drop.cy}
                r={drop.r}
                fill={`url(#${gradientDropId})`}
                className="animate-droplet-float"
                style={{ animationDelay: `${index * 0.65}s` }}
              />
            ))}
          </g>
        )}

        {variant === 'ribbon' && (
          <g>
            {/* Flowing organic water ribbon */}
            <path
              data-splash-layer
              d="M18 242C86 172 156 222 224 154C286 92 332 64 402 74C348 92 308 124 258 178C196 244 112 214 18 242Z"
              fill={`url(#${gradientRibbonId})`}
            />
            <path
              data-splash-layer
              d="M44 256C116 202 184 234 252 170C308 118 352 98 398 106C346 122 302 152 254 198C194 256 126 232 44 256Z"
              fill={`url(#${gradientPrimaryId})`}
              opacity="0.65"
            />
            <path
              data-splash-layer
              d="M72 226C136 186 196 208 256 148C302 102 342 84 386 84"
              stroke="#FFFFFF"
              strokeOpacity="0.7"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {filterDroplets(RIBBON_DROPLETS).map((drop, index) => (
              <circle
                key={index}
                data-splash-layer
                cx={drop.cx}
                cy={drop.cy}
                r={drop.r}
                fill={`url(#${gradientDropId})`}
                className="animate-droplet-float"
                style={{ animationDelay: `${index * 0.7}s` }}
              />
            ))}
          </g>
        )}

        {variant === 'ambient' && (
          <g>
            <ellipse
              data-splash-layer
              cx="210"
              cy="160"
              rx="168"
              ry="84"
              fill={`url(#${gradientRippleId})`}
              className="animate-ripple-pulse"
            />
            <ellipse
              data-splash-layer
              cx="210"
              cy="160"
              rx="124"
              ry="60"
              stroke={isDark ? '#80E5D6' : '#00AFA5'}
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
            <ellipse
              data-splash-layer
              cx="210"
              cy="160"
              rx="78"
              ry="36"
              stroke={isDark ? '#E9FAF7' : '#D8F0FF'}
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
          </g>
        )}

        {variant === 'burst' && (
          <g>
            <ellipse
              data-splash-layer
              cx="210"
              cy="192"
              rx="150"
              ry="42"
              fill={`url(#${gradientRippleId})`}
              className="animate-ripple-pulse"
            />
            <path
              data-splash-layer
              d="M84 186C96 132 142 94 196 86C158 112 134 150 130 194C112 192 96 189 84 186Z"
              fill={`url(#${gradientPrimaryId})`}
            />
            <path
              data-splash-layer
              d="M336 186C324 132 278 94 224 86C262 112 286 150 290 194C308 192 324 189 336 186Z"
              fill={`url(#${gradientPrimaryId})`}
            />
            <path
              data-splash-layer
              d="M114 176C124 138 152 108 186 96"
              stroke="#FFFFFF"
              strokeOpacity="0.68"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              data-splash-layer
              d="M306 176C296 138 268 108 234 96"
              stroke="#FFFFFF"
              strokeOpacity="0.68"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {filterDroplets(BURST_DROPLETS).map((drop, index) => (
              <circle
                key={index}
                data-splash-layer
                cx={drop.cx}
                cy={drop.cy}
                r={drop.r}
                fill={`url(#${gradientDropId})`}
                className="animate-droplet-float"
                style={{ animationDelay: `${index * 0.55}s` }}
              />
            ))}
          </g>
        )}
      </svg>
    </div>
  )
}
