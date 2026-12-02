import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import dropEmblemImg from '../../assets/images/brand-drop-emblem.png'
import { SITE_CONFIG } from '../../data/siteConfig'

const SPLASH_DROPLETS = [
  { id: 'sd1', top: '20%', left: '16%', size: 14, delay: 0.1 },
  { id: 'sd2', top: '28%', right: '18%', size: 12, delay: 0.28 },
  { id: 'sd3', bottom: '28%', left: '22%', size: 11, delay: 0.2 },
  { id: 'sd4', bottom: '24%', right: '16%', size: 15, delay: 0.35 },
]

/**
 * Initial-load fullscreen Splash Screen for AquaFlow.
 * Displays the existing water-drop logo emblem centered inside a circular badge
 * above the brand name and "Pure Refreshment" tagline with gentle aqua ripples,
 * mounted once at app root so client-side route navigation never re-triggers it.
 */
export function SplashScreen({
  brandName = SITE_CONFIG.brandName,
  tagline = 'Pure Refreshment',
  durationMs = 1150,
}) {
  const [visible, setVisible] = useState(true)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const holdTime = prefersReducedMotion ? 280 : durationMs
    const timer = window.setTimeout(() => {
      setVisible(false)
    }, holdTime)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setVisible(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [durationMs, prefersReducedMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="aquaflow-splash-screen"
          role="status"
          aria-live="polite"
          aria-label={`${brandName} — ${tagline}`}
          data-testid="splash-screen"
          onClick={() => setVisible(false)}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.02 }}
          transition={{ duration: prefersReducedMotion ? 0.18 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(62%_56%_at_50%_40%,#FFFFFF_0%,#E9FAF7_48%,#D8F0FF_100%)] px-6 select-none"
        >
          {/* Ambient soft aqua & deep teal atmospheric glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[18%] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-fresh-mint/35 blur-3xl sm:h-96 sm:w-96"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[12%] left-1/2 h-64 w-80 -translate-x-1/2 rounded-full bg-aqua-teal/15 blur-3xl"
          />

          {/* Subtle floating teardrop accents (lightweight inline SVG) */}
          {!prefersReducedMotion && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
              {SPLASH_DROPLETS.map((drop) => (
                <motion.svg
                  key={drop.id}
                  viewBox="0 0 24 30"
                  width={drop.size}
                  height={Math.round(drop.size * 1.25)}
                  initial={{ opacity: 0, y: 12, scale: 0.85 }}
                  animate={{ opacity: 0.72, y: -6, scale: 1 }}
                  transition={{
                    duration: 1.1,
                    delay: drop.delay,
                    ease: 'easeOut',
                  }}
                  style={{
                    top: drop.top,
                    bottom: drop.bottom,
                    left: drop.left,
                    right: drop.right,
                  }}
                  className="absolute"
                >
                  <path
                    d="M12 2C12 2 21 12.6 21 18.6C21 23.7915 16.9706 28 12 28C7.02944 28 3 23.7915 3 18.6C3 12.6 12 2 12 2Z"
                    fill="#00AFA5"
                    fillOpacity="0.28"
                  />
                  <path
                    d="M8.5 18.2C8.5 20.6 10 22.4 11.8 22.8"
                    stroke="#FFFFFF"
                    strokeOpacity="0.88"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </motion.svg>
              ))}
            </div>
          )}

          {/* Centered Circular Logo Stage with Concentric Water Ripples */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="relative flex items-center justify-center">
              {/* Expanding circular water ripple rings around logo */}
              {!prefersReducedMotion && (
                <>
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.85, opacity: 0.55 }}
                    animate={{ scale: 1.55, opacity: 0 }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="pointer-events-none absolute h-32 w-32 rounded-full border-2 border-aqua-teal/40 sm:h-36 sm:w-36 md:h-40 md:w-40"
                  />
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.85, opacity: 0.45 }}
                    animate={{ scale: 1.85, opacity: 0 }}
                    transition={{
                      duration: 1.5,
                      delay: 0.45,
                      repeat: Infinity,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="pointer-events-none absolute h-32 w-32 rounded-full border border-water-blue sm:h-36 sm:w-36 md:h-40 md:w-40"
                  />
                </>
              )}

              {/* Perfectly Circular AquaFlow Water-Drop Logo Container */}
              <motion.div
                data-testid="splash-circle-logo"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.78 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex aspect-square h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#063B46] via-[#00AFA5] to-[#084D5B] p-[4px] shadow-[0_20px_50px_-10px_rgba(6,59,70,0.34),0_8px_24px_-6px_rgba(0,175,165,0.28)] sm:h-34 sm:w-34 md:h-38 md:w-38"
              >
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[radial-gradient(68%_68%_at_50%_30%,#FFFFFF_0%,#F2FCFA_62%,#D8F0FF_100%)] p-3 ring-1 ring-inset ring-pure-white/95 sm:p-3.5">
                  <img
                    src={dropEmblemImg}
                    alt={`${brandName} water-drop symbol`}
                    width={428}
                    height={324}
                    decoding="sync"
                    className="-mt-0.5 h-auto max-h-[74%] w-[78%] object-contain"
                  />
                </div>
              </motion.div>
            </div>

            {/* Brand Name & Tagline */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-col items-center"
            >
              <span className="font-display text-3xl font-bold tracking-[-0.03em] text-ocean-deep sm:text-4xl md:text-[2.6rem]">
                {brandName}
              </span>

              <div className="mt-2.5 flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-aqua-teal" />
                <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#007A74] sm:text-sm">
                  {tagline}
                </span>
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-aqua-teal" />
              </div>

              {/* Subtle animated aqua water progress bar */}
              <div
                aria-hidden="true"
                className="mt-6 h-1 w-28 overflow-hidden rounded-full bg-ocean-deep/10 sm:w-36"
              >
                <motion.div
                  initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : Math.max(0.4, (durationMs - 120) / 1000),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full w-full rounded-full bg-gradient-to-r from-[#063B46] via-[#00AFA5] to-[#80E5D6]"
                />
              </div>
            </motion.div>
          </div>

          {/* Subtle Flowing Water Wave Ribbon Along Bottom Edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 overflow-hidden sm:h-24"
          >
            <svg
              viewBox="0 0 2880 120"
              preserveAspectRatio="none"
              className="animate-wave-slow absolute inset-0 h-full w-[200%] max-w-none"
            >
              <path
                d="M0,66 C360,24 720,104 1080,66 C1440,28 1800,104 2160,66 C2520,28 2700,94 2880,66 L2880,120 L0,120 Z"
                fill="#00AFA5"
                fillOpacity="0.14"
              />
            </svg>
            <svg
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              className="relative z-10 block h-full w-full"
            >
              <path
                d="M0,78 C320,38 640,106 980,72 C1200,50 1340,68 1440,80 L1440,120 L0,120 Z"
                fill="#FFFFFF"
                fillOpacity="0.72"
              />
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
