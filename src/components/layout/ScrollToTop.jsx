import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from '../../utils/gsapConfig'
import { scrollToSection } from '../../utils/scroll'

/**
 * Handles smooth scrolling to hash targets or resetting to top on route navigation,
 * then refreshes GSAP ScrollTrigger bounds.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    let scrollTimer = null

    if (hash) {
      const targetId = hash.slice(1)
      scrollTimer = window.setTimeout(() => {
        scrollToSection(targetId, { offset: 76 })
        ScrollTrigger.refresh()
      }, 45)
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      scrollTimer = window.setTimeout(() => {
        ScrollTrigger.refresh()
      }, 60)
    }

    return () => {
      if (scrollTimer !== null) window.clearTimeout(scrollTimer)
    }
  }, [pathname, hash])

  return null
}
