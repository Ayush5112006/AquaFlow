import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Lock, LockOpen, RotateCw } from 'lucide-react'
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { BRAND } from '../../data/brand'
import { useInViewport } from '../../hooks/useInViewport'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { cn } from '../../utils/cn'
import { isWebGLAvailable } from '../../utils/webgl'
import { Button } from '../ui/Button'
import { BottleFallback, WebGLErrorBoundary } from './BottleFallback'

const WaterBottleCanvas = lazy(() => import('./WaterBottleCanvas'))

const PHASE_LABELS = {
  closed: 'Sealed · Floating',
  opening: 'Unscrewing Cap…',
  open: 'Opened · Bottle Stationary',
  closing: 'Sealing Cap…',
}

/**
 * Reusable interactive 3D AquaFlow PET water bottle showcase with GSAP cap
 * unscrewing animation, mobile-friendly quality tiers, and WebGL fallback.
 */
export function AnimatedWaterBottle({
  brandName = BRAND.name,
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  showControls = true,
  quality = 'auto',
  className,
  heightClassName = 'h-[400px] min-[375px]:h-[450px] sm:h-[520px] lg:h-[570px]',
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen
  const [phase, setPhase] = useState(isOpen ? 'open' : 'closed')
  const [rippleCount, setRippleCount] = useState(0)
  const [webglReady] = useState(() => isWebGLAvailable())
  const [contextLost, setContextLost] = useState(false)

  const prefersReducedMotion = useReducedMotion()
  const isMobileViewport = useMediaQuery('(max-width: 767px)')
  const isLowCoreDevice =
    typeof navigator !== 'undefined' &&
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= 4

  const resolvedQuality =
    quality === 'auto'
      ? isMobileViewport || isLowCoreDevice
        ? 'mobile'
        : 'high'
      : quality

  const stageRef = useRef(null)
  const spinOffsetRef = useRef(0)
  const dragStateRef = useRef({ active: false, lastX: 0 })
  const canvasCleanupRef = useRef(null)
  const inViewport = useInViewport(stageRef, { rootMargin: '220px 0px', defaultInView: true })

  useEffect(() => {
    return () => {
      if (canvasCleanupRef.current) canvasCleanupRef.current()
    }
  }, [])

  const handleToggleCap = useCallback(() => {
    const nextOpen = !isOpen
    if (nextOpen) {
      spinOffsetRef.current = 0
      setRippleCount((count) => count + 1)
    }
    if (controlledOpen === undefined) {
      setInternalOpen(nextOpen)
    }
    if (onOpenChange) {
      onOpenChange(nextOpen)
    }
  }, [controlledOpen, isOpen, onOpenChange])

  const handlePointerDown = (event) => {
    dragStateRef.current = { active: true, lastX: event.clientX }
  }

  const handlePointerMove = (event) => {
    if (!dragStateRef.current.active) return
    const deltaX = event.clientX - dragStateRef.current.lastX
    dragStateRef.current.lastX = event.clientX
    spinOffsetRef.current += deltaX * 0.012
  }

  const handlePointerEnd = () => {
    dragStateRef.current.active = false
  }

  const handleCanvasCreated = useCallback(({ gl }) => {
    const domElement = gl?.domElement
    if (!domElement) return

    const onContextLost = (event) => {
      event.preventDefault()
      setContextLost(true)
    }
    const onContextRestored = () => {
      setContextLost(false)
    }

    domElement.addEventListener('webglcontextlost', onContextLost)
    domElement.addEventListener('webglcontextrestored', onContextRestored)

    canvasCleanupRef.current = () => {
      domElement.removeEventListener('webglcontextlost', onContextLost)
      domElement.removeEventListener('webglcontextrestored', onContextRestored)
    }
  }, [])

  const showFallback = !webglReady || contextLost

  return (
    <div
      ref={stageRef}
      className={cn(
        'glass-aqua-card relative w-full overflow-hidden rounded-[2rem]',
        heightClassName,
        className,
      )}
    >
      {/* Subtle Aqua Ambient Backdrop behind transparent bottle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_60%_at_50%_42%,rgba(216,240,255,0.85)_0%,rgba(233,250,247,0.55)_52%,rgba(255,255,255,0.85)_100%)]"
      />

      {/* Visual Water Ripple Pulse Triggered on Open Bottle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-15 flex items-center justify-center overflow-hidden"
      >
        <AnimatePresence>
          {rippleCount > 0 && !prefersReducedMotion && (
            <motion.div
              key={`open-ripple-${rippleCount}`}
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.35, ease: 'easeOut' }}
              className="relative -mt-28 flex items-center justify-center"
            >
              <motion.span
                initial={{ scale: 0.3, opacity: 0.78 }}
                animate={{ scale: 2.15, opacity: 0 }}
                transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                className="absolute h-36 w-36 rounded-full border-2 border-aqua-teal/55 bg-fresh-mint/12"
              />
              <motion.span
                initial={{ scale: 0.25, opacity: 0.65 }}
                animate={{ scale: 1.65, opacity: 0 }}
                transition={{ duration: 0.95, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="absolute h-28 w-28 rounded-full border border-water-blue/90"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Top Spec Header inside Stage */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 px-4 pt-4 sm:gap-3 sm:px-7 sm:pt-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-ocean-deep/10 bg-pure-white/85 px-3 py-1 backdrop-blur-md">
          <span
            aria-hidden="true"
            className={cn(
              'h-2 w-2 rounded-full transition-colors duration-300',
              isOpen ? 'bg-ocean-deep' : 'bg-aqua-teal',
            )}
          />
          <span className="font-mono text-[11px] font-medium text-ocean-deep">
            {PHASE_LABELS[phase] || PHASE_LABELS.closed}
          </span>
        </div>

        <div className="hidden items-center gap-1.5 rounded-full border border-ocean-deep/10 bg-pure-white/80 px-3 py-1 text-[11px] font-medium text-ocean-deep/70 backdrop-blur-md sm:inline-flex">
          <RotateCw className="h-3 w-3 text-aqua-teal" aria-hidden="true" />
          <span>Drag to rotate · 500 ml PET</span>
        </div>
      </div>

      {/* 3D WebGL Canvas or Static Image Fallback */}
      {showFallback ? (
        <div className="relative z-10 h-full w-full">
          <BottleFallback brandName={brandName} />
        </div>
      ) : (
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className="relative z-10 h-full w-full cursor-grab overflow-hidden active:cursor-grabbing touch-pan-y"
        >
          <WebGLErrorBoundary fallback={<BottleFallback brandName={brandName} />}>
            <Suspense
              fallback={
                <BottleFallback
                  brandName={brandName}
                  reason="Initializing interactive 3D bottle…"
                />
              }
            >
              <WaterBottleCanvas
                brandName={brandName}
                isOpen={isOpen}
                inViewport={inViewport}
                resolvedQuality={resolvedQuality}
                spinOffsetRef={spinOffsetRef}
                onPhaseChange={setPhase}
                onCanvasCreated={handleCanvasCreated}
              />
            </Suspense>
          </WebGLErrorBoundary>
        </div>
      )}

      {/* Interactive Cap Open / Close Test Bar */}
      {showControls && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 px-4 pb-4 sm:px-7 sm:pb-6">
          <div className="hidden rounded-2xl border border-ocean-deep/10 bg-pure-white/85 px-3.5 py-2 backdrop-blur-md sm:block">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-aqua-teal">
              Interactive 3D Cap
            </span>
            <span className="text-xs font-medium text-ocean-deep/80">
              {isOpen ? 'Unscrewed & separated' : 'Threaded seal locked'}
            </span>
          </div>

          <div className="pointer-events-auto ml-auto">
            <Button
              type="button"
              onClick={handleToggleCap}
              variant={isOpen ? 'primary' : 'aqua'}
              size="md"
              leftIcon={isOpen ? Lock : LockOpen}
              aria-pressed={isOpen}
              data-testid="toggle-bottle-cap"
            >
              {isOpen ? 'Close Bottle' : 'Open Bottle'}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
