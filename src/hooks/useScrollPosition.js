import { useEffect, useState } from 'react'

/**
 * Returns the vertical scroll offset and whether a threshold has been passed.
 * @param {number} threshold
 * @returns {{ scrollY: number, isScrolled: boolean }}
 */
export function useScrollPosition(threshold = 24) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    let frameId = null

    const updateScroll = () => {
      frameId = null
      setScrollY(window.scrollY || window.pageYOffset || 0)
    }

    const handleScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateScroll)
      }
    }

    frameId = window.requestAnimationFrame(updateScroll)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frameId !== null) window.cancelAnimationFrame(frameId)
    }
  }, [])

  return {
    scrollY,
    isScrolled: scrollY > threshold,
  }
}
