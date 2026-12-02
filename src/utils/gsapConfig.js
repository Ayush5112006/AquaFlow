import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let isRegistered = false

/**
 * Ensures GSAP plugins are registered exactly once across the client runtime.
 */
export function initGsap() {
  if (typeof window !== 'undefined' && !isRegistered) {
    gsap.registerPlugin(ScrollTrigger)
    isRegistered = true
  }
  return { gsap, ScrollTrigger }
}

initGsap()

export { gsap, ScrollTrigger }
