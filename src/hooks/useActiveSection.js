import { useEffect, useState } from 'react'

/**
 * Tracks the currently active section ID based on scroll position relative to a sticky header offset.
 * @param {string[]} sectionIds
 * @param {{ enabled?: boolean, offset?: number }} [options]
 * @returns {string}
 */
export function useActiveSection(sectionIds = [], { enabled = true, offset = 130 } = {}) {
  const [activeId, setActiveId] = useState(sectionIds[0] || '')

  const serializedIds = sectionIds.join(',')

  useEffect(() => {
    if (!enabled || !serializedIds) return undefined

    const ids = serializedIds.split(',').filter(Boolean)
    let frameId = null

    const computeActive = () => {
      frameId = null
      const scrollY = window.scrollY || window.pageYOffset || 0

      if (scrollY < 48) {
        setActiveId(ids[0] || '')
        return
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24
      if (nearBottom && ids.length > 0) {
        setActiveId(ids[ids.length - 1])
        return
      }

      let current = ids[0] || ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const { top } = el.getBoundingClientRect()
        if (top <= offset) {
          current = id
        }
      }

      setActiveId(current)
    }

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(computeActive)
      }
    }

    frameId = window.requestAnimationFrame(computeActive)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frameId !== null) window.cancelAnimationFrame(frameId)
    }
  }, [enabled, offset, serializedIds])

  return enabled ? activeId : ''
}
