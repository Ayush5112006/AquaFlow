import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useId, useRef } from 'react'
import { SUPPLY_ROUTE_STAGES } from '../../data/supply'
import { gsap } from '../../utils/gsapConfig'

/**
 * Animated SVG delivery route line drawn on scroll with GSAP ScrollTrigger
 * and accompanied by a subtle moving aqua pulse droplet.
 */
export function DeliveryRouteLine({ stages = SUPPLY_ROUTE_STAGES }) {
  const containerRef = useRef(null)
  const routeId = useId().replace(/:/g, '')
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const el = containerRef.current
    if (!el) return undefined

    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isReduced) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-route-path]',
        { strokeDashoffset: 100 },
        {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        },
      )

      gsap.from('[data-route-node]', {
        x: -10,
        opacity: 0,
        duration: 0.55,
        stagger: 0.16,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const gradId = `route-grad-${routeId}`

  return (
    <div ref={containerRef} className="relative pl-12 sm:pl-14" data-testid="delivery-route-line">
      {/* Left Vertical Curved SVG Route Track */}
      <svg
        viewBox="0 0 48 240"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-0 h-[calc(100%-16px)] w-10 sm:w-12"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={gradId} x1="24" y1="0" x2="24" y2="240" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#80E5D6" />
            <stop offset="55%" stopColor="#00AFA5" />
            <stop offset="100%" stopColor="#D8F0FF" />
          </linearGradient>
        </defs>

        {/* Faint guide track */}
        <path
          d="M24 18 C38 66, 10 92, 24 120 C38 148, 10 176, 24 222"
          stroke="rgba(233, 250, 247, 0.2)"
          strokeWidth="2.5"
          strokeDasharray="4 5"
          strokeLinecap="round"
        />

        {/* Animated glowing aqua route stroke */}
        <path
          data-route-path
          pathLength="100"
          d="M24 18 C38 66, 10 92, 24 120 C38 148, 10 176, 24 222"
          stroke={`url(#${gradId})`}
          strokeWidth="3"
          strokeDasharray="100"
          strokeDashoffset="0"
          strokeLinecap="round"
        />

        {/* Route stage junction dots */}
        <circle cx="24" cy="18" r="5" fill="#80E5D6" />
        <circle cx="24" cy="120" r="5" fill="#00AFA5" stroke="#E9FAF7" strokeWidth="1.5" />
        <circle cx="24" cy="222" r="5" fill="#D8F0FF" />

        {/* Subtle flowing pulse droplet along route */}
        {!prefersReducedMotion && (
          <motion.circle
            r="4.5"
            fill="#FFFFFF"
            animate={{
              cx: [24, 30, 18, 24, 30, 18, 24],
              cy: [18, 56, 88, 120, 152, 186, 222],
              opacity: [0, 1, 0.95, 1, 0.95, 1, 0],
            }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              repeatDelay: 0.6,
              ease: 'easeInOut',
            }}
          />
        )}
      </svg>

      {/* Route Stage Labels */}
      <ol className="space-y-6">
        {stages.map((stage) => (
          <li
            key={stage.id}
            data-route-node
            className="rounded-2xl border border-pure-white/12 bg-pure-white/6 px-4 py-3.5 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-sm font-semibold text-pure-white sm:text-base">
                {stage.label}
              </span>
              <span className="font-mono text-xs font-medium text-fresh-mint">
                {stage.step}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-ice-white/75">
              {stage.detail}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
