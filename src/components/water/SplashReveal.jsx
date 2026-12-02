import { useEffect, useRef } from 'react'
import { cn } from '../../utils/cn'
import { gsap } from '../../utils/gsapConfig'
import { WaterSplash } from './WaterSplash'

/**
 * Scroll-triggered container applying an entrance reveal paired with a subtle
 * ambient water splash halo. Uses transform/opacity only to avoid layout shifts.
 */
export function SplashReveal({
  children,
  splashVariant = 'ambient',
  tone = 'light',
  showSplash = true,
  className,
}) {
  const rootRef = useRef(null)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return undefined

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    const ctx = gsap.context(() => {
      gsap.from('[data-splash-reveal-content]', {
        y: 20,
        opacity: 0,
        scale: 0.985,
        duration: 0.78,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true,
        },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      {showSplash && (
        <WaterSplash
          variant={splashVariant}
          trigger="scroll"
          intensity="subtle"
          tone={tone}
          className="pointer-events-none absolute -top-10 -right-8 z-0 h-56 w-64 opacity-70 sm:h-72 sm:w-80"
        />
      )}
      <div data-splash-reveal-content className="relative z-10">
        {children}
      </div>
    </div>
  )
}
