import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Droplets } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Container } from '../../components/layout/Container'
import { Section } from '../../components/layout/Section'
import { AnimatedWaterBottle } from '../../components/three'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { DisplayHeading, Text } from '../../components/ui/Typography'
import { FloatingDroplets, WaterSplash } from '../../components/water'
import { BRAND } from '../../data/brand'
import { gsap } from '../../utils/gsapConfig'
import { scrollToSection } from '../../utils/scroll'

/**
 * Full-width signature hero section pairing editorial typography and scroll CTAs
 * with the interactive 3D AquaFlow PET bottle showcase.
 */
export function HeroSection() {
  const heroRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isReduced) return undefined

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-text]', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      gsap.from('[data-hero-bottle]', {
        y: 30,
        scale: 0.96,
        opacity: 0,
        duration: 0.95,
        delay: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  const handleScrollTo = (event, sectionId) => {
    event.preventDefault()
    scrollToSection(sectionId, { offset: 76 })
    window.history.replaceState(null, '', `/#${sectionId}`)
  }

  return (
    <Section
      id="home"
      aria-labelledby="hero-heading"
      surface="hero"
      spacing="none"
      className="scroll-mt-20 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      {/* Light aqua ambient gradients & subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-water-grid opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-[6%] h-[28rem] w-[28rem] rounded-full bg-fresh-mint/28 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-20 h-80 w-80 rounded-full bg-water-blue/80 blur-3xl"
      />

      <Container size="wide" className="relative z-10" ref={heroRef}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Label, Headline, Subtitle & CTAs (First on Mobile) */}
          <div className="lg:col-span-6 lg:pr-4">
            <div data-hero-text>
              <Badge tone="aqua" dot className="tracking-[0.16em]">
                PURE REFRESHMENT
              </Badge>
            </div>

            <DisplayHeading id="hero-heading" data-hero-text className="mt-6">
              Every Drop.{' '}
              <span className="block text-gradient-aqua sm:inline">
                Pure Refreshment.
              </span>
            </DisplayHeading>

            <Text data-hero-text variant="lead" className="mt-6 max-w-xl">
              Quality bottled drinking water for businesses, retailers and bulk supply
              requirements.
            </Text>

            <div data-hero-text className="mt-9 flex flex-wrap items-center gap-4">
              <Button
                href="#products"
                onClick={(event) => handleScrollTo(event, 'products')}
                variant="primary"
                size="lg"
                rightIcon={ArrowRight}
                data-testid="hero-cta-products"
              >
                Explore Our Products
              </Button>

              <Button
                href="#enquiry"
                onClick={(event) => handleScrollTo(event, 'enquiry')}
                variant="secondary"
                size="lg"
                leftIcon={Droplets}
                data-testid="hero-cta-pricing"
              >
                Get Bulk Pricing
              </Button>
            </div>
          </div>

          {/* Right Side: Interactive 3D Bottle, Water Splash & Floating Droplets */}
          <div data-hero-bottle className="relative lg:col-span-6">
            {/* Soft aqua radial lighting halo behind bottle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(128,229,214,0.34)_0%,rgba(216,240,255,0.28)_50%,transparent_75%)] blur-2xl"
            />

            {/* Elegant water splash crown framing the bottle */}
            <WaterSplash
              variant="crown"
              trigger="mount"
              intensity="medium"
              className="pointer-events-none absolute -bottom-10 left-1/2 z-0 h-56 w-[108%] -translate-x-1/2 opacity-80 sm:h-64"
            />

            {/* Curated floating droplets around the bottle stage */}
            <FloatingDroplets
              density="balanced"
              includeBubbles
              includeCondensation
              className="inset-0 z-20"
            />

            <div className="relative z-10">
              <AnimatedWaterBottle
                brandName={BRAND.name}
                heightClassName="h-[395px] min-[375px]:h-[450px] sm:h-[540px] lg:h-[600px]"
              />
            </div>
          </div>
        </div>

        {/* Smooth Scroll Indicator */}
        <div className="mt-10 flex justify-center lg:mt-12">
          <a
            href="#products"
            onClick={(event) => handleScrollTo(event, 'products')}
            aria-label="Scroll to explore products"
            className="group inline-flex flex-col items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-[0.14em] text-ocean-deep/75 uppercase transition-colors hover:text-ocean-deep"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
              }
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ocean-deep/15 bg-pure-white/80 text-[#007A74] shadow-water-sm transition-colors group-hover:border-aqua-teal group-hover:bg-ice-white"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </a>
        </div>
      </Container>
    </Section>
  )
}
