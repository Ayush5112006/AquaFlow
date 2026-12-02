import { useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Container } from '../../components/layout/Container'
import { BottleFallback, WebGLErrorBoundary } from '../../components/three'
import { Badge } from '../../components/ui/Badge'
import { Eyebrow, Heading, SpecText, Text } from '../../components/ui/Typography'
import { WaterSplash } from '../../components/water'
import { BOTTLE_STORY_SCENES } from '../../data/bottleStory'
import { BRAND } from '../../data/brand'
import { useInViewport } from '../../hooks/useInViewport'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { cn } from '../../utils/cn'
import { gsap } from '../../utils/gsapConfig'
import { scrollToSection } from '../../utils/scroll'
import { isWebGLAvailable } from '../../utils/webgl'

const ScrollBottleCanvas = lazy(() =>
  import('../../components/three/ScrollBottleCanvas'),
)

const INITIAL_STORY_STATE = {
  bottleY: -3.2,
  bottleX: 0,
  bottleRotY: -0.5,
  bottleTiltX: 0,
  bottleTiltZ: 0,
  bottleScale: 0.9,
  dropletsOpacity: 0,
  capRotY: 0,
  capLiftY: 0,
  capOffsetX: 0,
  capTiltZ: 0,
  camX: 0,
  camY: 0.4,
  camZ: 5.7,
  lookAtY: 0,
  rimLightIntensity: 2.0,
  specularSweep: -3.4,
  waterRippleStrength: 0.2,
  splashBurstOpacity: 0,
  splashBurstScale: 0.8,
}

const REDUCED_MOTION_PRESETS = {
  1: { ...INITIAL_STORY_STATE, bottleY: 0, bottleRotY: 0.2, bottleScale: 1, dropletsOpacity: 1, camY: 0.14, camZ: 5.0 },
  2: { ...INITIAL_STORY_STATE, bottleY: 0, bottleRotY: Math.PI * 0.9, bottleScale: 1, dropletsOpacity: 1, camX: 0.4, camY: 0.22, camZ: 4.8, specularSweep: 3.0, rimLightIntensity: 4.0 },
  3: { ...INITIAL_STORY_STATE, bottleY: 0, bottleRotY: 0, bottleScale: 1, dropletsOpacity: 1, capRotY: Math.PI * 4.5, capLiftY: 0.88, capOffsetX: 0.24, capTiltZ: -0.18, camY: 0.34, camZ: 4.85, lookAtY: 0.24, splashBurstOpacity: 0.6, splashBurstScale: 0.92 },
  4: { ...INITIAL_STORY_STATE, bottleY: 0, bottleRotY: 0, bottleTiltZ: 0.08, bottleTiltX: 0.03, bottleScale: 1, dropletsOpacity: 1, capRotY: Math.PI * 4.8, capLiftY: 1.0, capOffsetX: 0.26, capTiltZ: -0.2, camY: 0.3, camZ: 4.9, lookAtY: 0.2, waterRippleStrength: 1.25, splashBurstOpacity: 1, splashBurstScale: 1.05 },
  5: { ...INITIAL_STORY_STATE, bottleY: 0.45, bottleRotY: 0.15, bottleScale: 0.96, dropletsOpacity: 0.5, camY: 0.18, camZ: 5.2 },
}

/**
 * Populates the 5-scene GSAP bottle animation timeline operating on `stateProxy`.
 */
function populateBottleTimeline(tl, stateProxy, { shiftForText = true } = {}) {
  // Scene 1 (0.0 -> 1.0): Bottle enters from bottom, rotates slowly, droplets appear
  tl.to(
    stateProxy,
    {
      bottleY: 0,
      bottleScale: 1,
      bottleRotY: 0.35,
      dropletsOpacity: 1,
      camZ: 5.0,
      camY: 0.14,
      duration: 1.0,
      ease: 'power2.out',
    },
    0,
  )

  // Scene 2 (1.0 -> 2.2): Gradual rotation, subtle camera shift, light sweep across PET
  tl.to(
    stateProxy,
    {
      bottleRotY: Math.PI * 1.15,
      bottleX: shiftForText ? -0.45 : 0,
      camX: 0.45,
      camY: 0.24,
      camZ: 4.75,
      specularSweep: 3.4,
      rimLightIntensity: 4.2,
      duration: 1.2,
      ease: 'none',
    },
    1.0,
  )

  // Scene 3 (2.2 -> 3.6): Bottle centers; separate 3D cap unscrews, lifts & separates
  tl.to(
    stateProxy,
    {
      bottleX: 0,
      bottleRotY: Math.PI * 2,
      camX: 0,
      camY: 0.36,
      camZ: 4.8,
      lookAtY: 0.26,
      duration: 0.55,
      ease: 'power2.inOut',
    },
    2.2,
  )
  tl.to(
    stateProxy,
    {
      capRotY: Math.PI * 4.5,
      capLiftY: 0.22,
      duration: 0.75,
      ease: 'power1.inOut',
    },
    2.45,
  )
  tl.to(
    stateProxy,
    {
      capLiftY: 0.92,
      capOffsetX: 0.26,
      capTiltZ: -0.18,
      capRotY: Math.PI * 4.85,
      splashBurstOpacity: 0.65,
      splashBurstScale: 0.92,
      duration: 0.45,
      ease: 'power3.out',
    },
    3.15,
  )

  // Scene 4 (3.6 -> 4.7): Bottle tilts slightly, water ripples & splash particles bloom
  tl.to(
    stateProxy,
    {
      bottleX: shiftForText ? -0.55 : 0,
      bottleTiltZ: 0.085,
      bottleTiltX: 0.035,
      capLiftY: 1.04,
      waterRippleStrength: 1.35,
      splashBurstOpacity: 1,
      splashBurstScale: 1.08,
      camY: 0.28,
      lookAtY: 0.16,
      duration: 1.1,
      ease: 'sine.inOut',
    },
    3.6,
  )

  // Scene 5 (4.7 -> 5.6): Bottle returns upright & exits cleanly toward next section
  tl.to(
    stateProxy,
    {
      bottleX: 0,
      bottleTiltZ: 0,
      bottleTiltX: 0,
      bottleY: 3.65,
      bottleScale: 0.86,
      dropletsOpacity: 0,
      splashBurstOpacity: 0,
      waterRippleStrength: 0.2,
      lookAtY: 0.45,
      duration: 0.9,
      ease: 'power2.in',
    },
    4.7,
  )
}

/**
 * Five-scene scroll-controlled persistent 3D water bottle journey powered by
 * Three.js, React Three Fiber, and GSAP ScrollTrigger.
 */
export function ScrollBottleExperience({ brandName = BRAND.name }) {
  const sectionRef = useRef(null)
  const pinStageRef = useRef(null)
  const storyStateRef = useRef({ ...INITIAL_STORY_STATE })
  const lastSceneRef = useRef(1)
  const canvasCleanupRef = useRef(null)

  const prefersReducedMotion = useReducedMotion()
  const isMobileViewport = useMediaQuery('(max-width: 767px)')
  const isLowCoreDevice =
    typeof navigator !== 'undefined' &&
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= 4

  const resolvedQuality =
    isMobileViewport || isLowCoreDevice ? 'mobile' : 'high'

  const [webglReady] = useState(() => isWebGLAvailable())
  const [contextLost, setContextLost] = useState(false)
  const [activeScene, setActiveScene] = useState(1)
  const inViewport = useInViewport(sectionRef, { rootMargin: '320px 0px', defaultInView: true })

  const showFallback = !webglReady || contextLost

  useEffect(() => {
    return () => {
      if (canvasCleanupRef.current) canvasCleanupRef.current()
    }
  }, [])

  const handleCanvasCreated = useCallback(({ gl }) => {
    const domElement = gl?.domElement
    if (!domElement) return

    const onLost = (event) => {
      event.preventDefault()
      setContextLost(true)
    }
    const onRestored = () => {
      setContextLost(false)
    }

    domElement.addEventListener('webglcontextlost', onLost)
    domElement.addEventListener('webglcontextrestored', onRestored)

    canvasCleanupRef.current = () => {
      domElement.removeEventListener('webglcontextlost', onLost)
      domElement.removeEventListener('webglcontextrestored', onRestored)
    }
  }, [])

  // Initialize GSAP matchMedia ScrollTrigger choreography (desktop pinned vs mobile sticky flow)
  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !pinStageRef.current) {
      return undefined
    }

    const mm = gsap.matchMedia()

    // Desktop (>= 768px): Pinned persistent 3D canvas + cross-faded overlay stages
    mm.add('(min-width: 768px)', () => {
      Object.assign(storyStateRef.current, INITIAL_STORY_STATE)

      const stageEls = gsap.utils.toArray('[data-desktop-stage]', pinStageRef.current)
      gsap.set(stageEls, { autoAlpha: 0, y: 20 })
      if (stageEls[0]) gsap.set(stageEls[0], { autoAlpha: 1, y: 0 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinStageRef.current,
          pin: true,
          scrub: 1.05,
          start: 'top top',
          end: '+=2800',
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const next = Math.min(
              BOTTLE_STORY_SCENES.length,
              Math.max(1, Math.floor(self.progress * BOTTLE_STORY_SCENES.length) + 1),
            )
            if (next !== lastSceneRef.current) {
              lastSceneRef.current = next
              setActiveScene(next)
            }
          },
        },
      })

      populateBottleTimeline(tl, storyStateRef.current, { shiftForText: true })

      // Cross-fade desktop stage text layers cleanly along the 0..5.6 timeline
      const windows = [
        [0.05, 0.85],
        [1.05, 2.05],
        [2.3, 3.45],
        [3.65, 4.6],
        [4.75, 5.4],
      ]

      stageEls.forEach((el, idx) => {
        const [inAt, outAt] = windows[idx] || [0, 1]
        if (idx > 0) {
          tl.to(el, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power2.out' }, inAt)
        }
        if (idx < stageEls.length - 1) {
          tl.to(el, { autoAlpha: 0, y: -16, duration: 0.22, ease: 'power2.in' }, outAt)
        }
      })

      return () => {
        tl.kill()
      }
    })

    // Mobile (< 768px): Sticky top 3D stage + naturally scrolling story cards (no pin jumps)
    mm.add('(max-width: 767px)', () => {
      Object.assign(storyStateRef.current, INITIAL_STORY_STATE)

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 15%',
          end: 'bottom 85%',
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const next = Math.min(
              BOTTLE_STORY_SCENES.length,
              Math.max(1, Math.floor(self.progress * BOTTLE_STORY_SCENES.length) + 1),
            )
            if (next !== lastSceneRef.current) {
              lastSceneRef.current = next
              setActiveScene(next)
            }
          },
        },
      })

      populateBottleTimeline(tl, storyStateRef.current, { shiftForText: false })

      return () => {
        tl.kill()
      }
    })

    return () => {
      mm.revert()
    }
  }, [prefersReducedMotion])

  const handleReducedMotionSelect = (sceneId) => {
    setActiveScene(sceneId)
    lastSceneRef.current = sceneId
    const preset = REDUCED_MOTION_PRESETS[sceneId] || REDUCED_MOTION_PRESETS[4]
    Object.assign(storyStateRef.current, preset)
  }

  const handleJumpToProducts = (event) => {
    event.preventDefault()
    scrollToSection('products', { offset: 76 })
    window.history.replaceState(null, '', '/#products')
  }

  return (
    <section
      ref={sectionRef}
      id="bottle-story"
      aria-labelledby="bottle-story-heading"
      data-testid="scroll-bottle-experience"
      className="relative bg-gradient-to-b from-pure-white via-ice-white/85 to-pure-white"
    >
      <h2 id="bottle-story-heading" className="sr-only">
        Interactive 3D Bottle Experience
      </h2>
      <div
        ref={pinStageRef}
        className={cn(
          'relative w-full',
          !prefersReducedMotion && 'md:h-[100svh] md:min-h-[620px] md:overflow-hidden',
          prefersReducedMotion && 'py-16 sm:py-24',
        )}
      >
        {/* Top Subtle Header Bar on Desktop Pinned Canvas */}
        <div className="pointer-events-none relative z-20 pt-8 md:absolute md:inset-x-0 md:top-16 md:pt-4">
          <Container className="flex items-center justify-between gap-4">
            <Badge tone="aqua" dot>
              3D Bottle Journey · Scene 0{activeScene}
            </Badge>

            <a
              href="#products"
              onClick={handleJumpToProducts}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-ocean-deep/12 bg-pure-white/85 px-3.5 py-1.5 text-xs font-semibold text-ocean-deep/75 backdrop-blur-md transition-colors hover:border-aqua-teal hover:text-ocean-deep"
            >
              <span>Skip to Products</span>
              <ArrowDown className="h-3.5 w-3.5 text-aqua-teal" aria-hidden="true" />
            </a>
          </Container>
        </div>

        {/* ONE Persistent 3D Canvas Stage (Sticky on Mobile, Fullscreen Pinned on Desktop) */}
        <div
          className={cn(
            'relative z-10 w-full overflow-hidden',
            prefersReducedMotion
              ? 'mx-auto my-6 h-[380px] max-w-2xl sm:h-[460px]'
              : 'sticky top-16 h-[46svh] min-h-[300px] md:absolute md:inset-0 md:top-0 md:h-full',
          )}
        >
          {/* Ambient radial water backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(58%_54%_at_50%_50%,rgba(216,240,255,0.68)_0%,rgba(233,250,247,0.35)_52%,transparent_78%)]"
          />

          {/* Subtle stage splash halo visible during Scene 4 */}
          {activeScene === 4 && (
            <WaterSplash
              variant="burst"
              trigger="always"
              intensity="subtle"
              className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-80 w-96 -translate-x-1/2 -translate-y-1/2 opacity-70"
            />
          )}

          {showFallback ? (
            <div className="mx-auto flex h-full max-w-md items-center justify-center p-4">
              <BottleFallback brandName={brandName} />
            </div>
          ) : (
            <WebGLErrorBoundary
              fallback={
                <div className="mx-auto flex h-full max-w-md items-center justify-center p-4">
                  <BottleFallback brandName={brandName} />
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="mx-auto flex h-full max-w-md items-center justify-center p-4">
                    <BottleFallback
                      brandName={brandName}
                      reason="Loading scroll-controlled 3D bottle…"
                    />
                  </div>
                }
              >
                <ScrollBottleCanvas
                  brandName={brandName}
                  inViewport={inViewport}
                  resolvedQuality={resolvedQuality}
                  storyStateRef={storyStateRef}
                  onCanvasCreated={handleCanvasCreated}
                />
              </Suspense>
            </WebGLErrorBoundary>
          )}
        </div>

        {/* Desktop Pinned Scene Overlays */}
        {!prefersReducedMotion && (
          <div className="pointer-events-none relative z-20 hidden h-full md:block">
            <Container className="relative h-full">
              {BOTTLE_STORY_SCENES.map((scene) => (
                <div
                  key={scene.id}
                  data-desktop-stage={scene.id}
                  data-testid={`story-scene-${scene.id}`}
                  className={cn(
                    'absolute top-1/2 -translate-y-1/2 max-w-xs lg:max-w-sm xl:max-w-md',
                    scene.align === 'left' && 'left-6 lg:left-12 text-left',
                    scene.align === 'right' && 'right-6 lg:right-12 text-left',
                    scene.align === 'center' && 'inset-x-0 mx-auto text-center',
                  )}
                >
                  <div className="rounded-[1.75rem] border border-ocean-deep/10 bg-pure-white/86 p-6 shadow-water-lg backdrop-blur-xl sm:p-7">
                    <div
                      className={cn(
                        'flex items-center gap-2.5',
                        scene.align === 'center' && 'justify-center',
                      )}
                    >
                      <SpecText tone="aqua" className="text-xs">
                        {scene.step}
                      </SpecText>
                      <Eyebrow>{scene.eyebrow}</Eyebrow>
                    </div>

                    <Heading
                      level={3}
                      tone={scene.isSignatureHeadline ? 'gradient' : 'default'}
                      align={scene.align === 'center' ? 'center' : 'left'}
                      className={cn('mt-3', scene.isSignatureHeadline && 'type-h2')}
                    >
                      {scene.title}
                    </Heading>

                    <Text
                      variant="small"
                      align={scene.align === 'center' ? 'center' : 'left'}
                      className="mt-2.5"
                    >
                      {scene.description}
                    </Text>
                  </div>
                </div>
              ))}

              {/* Desktop Bottom Scene Progress Dots */}
              <div className="absolute inset-x-0 bottom-7 flex items-center justify-center gap-2">
                {BOTTLE_STORY_SCENES.map((scene) => (
                  <span
                    key={scene.id}
                    aria-hidden="true"
                    className={cn(
                      'h-1.5 rounded-full transition-all duration-300',
                      activeScene === scene.id
                        ? 'w-8 bg-aqua-teal'
                        : 'w-2.5 bg-ocean-deep/20',
                    )}
                  />
                ))}
              </div>
            </Container>
          </div>
        )}

        {/* Mobile Scrolling Story Cards (and Reduced Motion Interactive Stage Stepper) */}
        <div
          className={cn(
            'relative z-20 pb-14',
            prefersReducedMotion ? 'block' : 'md:hidden',
          )}
        >
          <Container>
            {prefersReducedMotion ? (
              <div className="mx-auto max-w-2xl text-center">
                <div className="mb-6 flex flex-wrap justify-center gap-2">
                  {BOTTLE_STORY_SCENES.map((scene) => (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => handleReducedMotionSelect(scene.id)}
                      className={cn(
                        'rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                        activeScene === scene.id
                          ? 'border-ocean-deep bg-ocean-deep text-pure-white'
                          : 'border-ocean-deep/12 bg-pure-white text-ocean-deep/75 hover:border-aqua-teal',
                      )}
                    >
                      Scene {scene.id}
                    </button>
                  ))}
                </div>

                {BOTTLE_STORY_SCENES.filter((s) => s.id === activeScene).map((scene) => (
                  <div
                    key={scene.id}
                    className="rounded-[1.75rem] border border-ocean-deep/10 bg-pure-white/95 p-6 shadow-water-md"
                  >
                    <Eyebrow>{scene.eyebrow}</Eyebrow>
                    <Heading
                      level={3}
                      align="center"
                      className="mt-3 type-h2"
                    >
                      {scene.title}
                    </Heading>
                    <Text align="center" className="mt-2.5">
                      {scene.description}
                    </Text>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-10 pt-6">
                {BOTTLE_STORY_SCENES.map((scene) => (
                  <article
                    key={scene.id}
                    data-testid={`mobile-story-scene-${scene.id}`}
                    className="rounded-[1.75rem] border border-ocean-deep/10 bg-pure-white/92 p-6 shadow-water-md backdrop-blur-md"
                  >
                    <div className="flex items-center gap-2.5">
                      <SpecText tone="aqua" className="text-xs">
                        {scene.step}
                      </SpecText>
                      <Eyebrow>{scene.eyebrow}</Eyebrow>
                    </div>
                    <Heading
                      level={3}
                      tone={scene.isSignatureHeadline ? 'gradient' : 'default'}
                      className={cn('mt-3', scene.isSignatureHeadline && 'type-h2')}
                    >
                      {scene.title}
                    </Heading>
                    <Text variant="small" className="mt-2">
                      {scene.description}
                    </Text>
                  </article>
                ))}
              </div>
            )}
          </Container>
        </div>
      </div>
    </section>
  )
}
