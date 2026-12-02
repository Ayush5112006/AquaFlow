import { useEffect, useState } from 'react'

/**
 * Observes whether a target element is within or near the browser viewport.
 * Used to pause heavy offscreen animations and Three.js WebGL frameloops.
 */
export function useInViewport(
  targetRef,
  { rootMargin = '240px 0px', threshold = 0, defaultInView = true } = {},
) {
  const [inViewport, setInViewport] = useState(defaultInView)

  useEffect(() => {
    const element = targetRef?.current
    if (!element || typeof window === 'undefined') return undefined
    if (typeof window.IntersectionObserver !== 'function') return undefined

    const observer = new window.IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          setInViewport(entry.isIntersecting)
        }
      },
      { rootMargin, threshold },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [targetRef, rootMargin, threshold])

  return inViewport
}
