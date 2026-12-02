import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BRAND } from '../../data/brand'
import { NAV_CTA, NAV_LINKS } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrollPosition } from '../../hooks/useScrollPosition'
import { cn } from '../../utils/cn'
import { scrollToSection } from '../../utils/scroll'
import { BrandMark } from '../ui/BrandMark'
import { Button } from '../ui/Button'
import { Container } from './Container'

const SURFACE_CLASSES = {
  white: {
    top: 'bg-pure-white/92 border-ocean-deep/6',
    scrolled: 'bg-pure-white/96 border-ocean-deep/10 shadow-water-sm',
  },
  ice: {
    top: 'bg-pure-white/86 border-ocean-deep/6',
    scrolled: 'bg-ice-white/88 border-aqua-teal/18 shadow-water-sm',
  },
}

/**
 * Minimal, sticky, responsive navigation bar with scroll compaction,
 * smooth section scrolling, active scroll-spy tracking, and mobile drawer.
 */
export function Navbar({
  brandName = BRAND.name,
  brandTagline = BRAND.shortTagline,
  showBrandTagline = false,
  brandTo = '/',
  links = NAV_LINKS,
  ctaLabel = NAV_CTA.label,
  ctaTarget = NAV_CTA,
  surface = 'ice',
  onLinkSelect,
  className,
}) {
  const { isScrolled } = useScrollPosition(24)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [pendingSection, setPendingSection] = useState('')
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()
  const prefersReducedMotion = useReducedMotion()

  const isHomeRoute = pathname === '/'
  const sectionIds = links.map((item) => item.sectionId).filter(Boolean)
  const observedSection = useActiveSection(sectionIds, {
    enabled: isHomeRoute,
    offset: 132,
  })

  // Derive active link cleanly across scroll-spy, URL hash, and standalone routes
  const resolvedActiveId = (() => {
    if (pendingSection && isHomeRoute) return pendingSection
    if (isHomeRoute) return observedSection || (hash ? hash.slice(1) : 'home')
    const routeMatch = links.find(
      (item) =>
        item.to === pathname ||
        (item.sectionId && pathname === `/${item.sectionId}`),
    )
    return routeMatch?.id || ''
  })()

  // Clear temporary clicked override once observed scroll catches up
  useEffect(() => {
    if (!pendingSection) return undefined
    const timer = window.setTimeout(() => setPendingSection(''), 700)
    return () => window.clearTimeout(timer)
  }, [pendingSection])

  // Close mobile menu on Escape key or desktop resize
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Prevent background page scroll while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [mobileOpen])

  const closeMenu = () => setMobileOpen(false)

  const handleItemNavigation = (event, item) => {
    closeMenu()
    if (onLinkSelect) onLinkSelect(item)

    if (!item?.sectionId) return

    event.preventDefault()

    if (isHomeRoute) {
      setPendingSection(item.sectionId)
      const scrolled = scrollToSection(item.sectionId, {
        offset: isScrolled ? 68 : 80,
      })
      if (scrolled) {
        const nextUrl = item.sectionId === 'home' ? '/' : `/#${item.sectionId}`
        window.history.replaceState(null, '', nextUrl)
      }
      return
    }

    const targetUrl = item.sectionId === 'home' ? '/' : `/#${item.sectionId}`
    navigate(targetUrl)
  }

  const surfaceTheme = SURFACE_CLASSES[surface] || SURFACE_CLASSES.ice

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'sticky top-0 z-50 h-20 w-full pointer-events-none',
        className,
      )}
    >
      <div
        className={cn(
          'pointer-events-auto relative w-full border-b backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300',
          isScrolled ? surfaceTheme.scrolled : surfaceTheme.top,
        )}
      >
        <Container>
          <div
            className={cn(
              'flex items-center justify-between gap-4 transition-[height] duration-300 ease-out',
              isScrolled ? 'h-16' : 'h-20',
            )}
          >
          {/* Left: Configurable Brand Logo */}
          <BrandMark
            name={brandName}
            subtitle={brandTagline}
            showSubtitle={showBrandTagline}
            compact={isScrolled}
            to={brandTo}
            onClick={(event) =>
              handleItemNavigation(event, { id: 'home', sectionId: 'home', to: '/' })
            }
          />

          {/* Center: Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {links.map((item) => {
              const isActive = resolvedActiveId === item.id || resolvedActiveId === item.sectionId
              return (
                <a
                  key={item.id}
                  href={item.to}
                  onClick={(event) => handleItemNavigation(event, item)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative inline-flex items-center px-4 py-2 text-[15px] tracking-[-0.01em] transition-colors duration-200 rounded-full',
                    isActive
                      ? 'font-semibold text-ocean-deep'
                      : 'font-medium text-ocean-deep/70 hover:text-ocean-deep hover:bg-ice-white/70',
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-active-bar"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-aqua-teal"
                    />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Right: Aqua Teal CTA & Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <Button
                href={ctaTarget?.to || '/#contact'}
                onClick={(event) => handleItemNavigation(event, ctaTarget)}
                variant="aqua"
                size={isScrolled ? 'sm' : 'md'}
                rightIcon={ArrowUpRight}
                className={cn(
                  'transition-all duration-300',
                  isScrolled ? 'px-5 text-xs sm:text-sm' : 'px-6',
                )}
              >
                {ctaLabel}
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={cn(
                'inline-flex h-10 w-10 items-center justify-center rounded-full border border-ocean-deep/12 bg-ice-white/80 text-ocean-deep transition-colors duration-200 hover:border-aqua-teal/40 hover:bg-ice-white lg:hidden cursor-pointer',
                mobileOpen && 'border-aqua-teal bg-ocean-deep text-pure-white hover:bg-ocean-deep',
              )}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Hamburger Drawer + Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              aria-hidden="true"
              className="absolute inset-x-0 top-full z-40 h-dvh bg-ocean-deep/20 backdrop-blur-[2px] lg:hidden"
            />

            <motion.div
              id="mobile-navigation-drawer"
              key="mobile-nav-panel"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full z-50 border-b border-ocean-deep/10 bg-pure-white/97 shadow-water-lg backdrop-blur-2xl lg:hidden"
            >
              <Container className="py-5">
                <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                  {links.map((item) => {
                    const isActive =
                      resolvedActiveId === item.id || resolvedActiveId === item.sectionId
                    return (
                      <a
                        key={item.id}
                        href={item.to}
                        onClick={(event) => handleItemNavigation(event, item)}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'flex items-center justify-between rounded-2xl px-4 py-3 text-base transition-colors duration-200',
                          isActive
                            ? 'bg-ice-white font-semibold text-ocean-deep ring-1 ring-aqua-teal/30'
                            : 'font-medium text-ocean-deep/75 hover:bg-ice-white/60 hover:text-ocean-deep',
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={cn(
                              'h-2 w-2 rounded-full transition-colors',
                              isActive ? 'bg-aqua-teal' : 'bg-ocean-deep/15',
                            )}
                          />
                          <span>{item.label}</span>
                        </span>
                        <ArrowUpRight
                          className={cn(
                            'h-4 w-4 transition-transform',
                            isActive ? 'text-aqua-teal' : 'text-ocean-deep/35',
                          )}
                          aria-hidden="true"
                        />
                      </a>
                    )
                  })}
                </nav>

                <div className="mt-4 border-t border-ocean-deep/8 pt-4 sm:hidden">
                  <Button
                    href={ctaTarget?.to || '/#contact'}
                    onClick={(event) => handleItemNavigation(event, ctaTarget)}
                    variant="aqua"
                    size="md"
                    fullWidth
                    rightIcon={ArrowUpRight}
                  >
                    {ctaLabel}
                  </Button>
                </div>
              </Container>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      </div>
    </motion.header>
  )
}
