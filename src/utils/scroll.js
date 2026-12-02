/**
 * Smoothly scrolls to a DOM section ID while offsetting for a sticky navbar.
 * Respects user reduced-motion preferences.
 * @param {string} sectionId
 * @param {{ offset?: number }} [options]
 * @returns {boolean}
 */
export function scrollToSection(sectionId, { offset = 76 } = {}) {
  if (typeof window === 'undefined' || !sectionId) return false

  if (sectionId === 'home') {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
    return true
  }

  const target = document.getElementById(sectionId)
  if (!target) return false

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const targetTop = target.getBoundingClientRect().top + window.scrollY - offset

  window.scrollTo({
    top: Math.max(0, targetTop),
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  })

  return true
}
