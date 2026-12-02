import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Image as ImageIcon,
  MessageCircle,
  Package,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { BRAND } from '../../data/brand'
import { cn } from '../../utils/cn'
import { createWhatsAppEnquiryUrl } from '../../utils/whatsapp'
import { AnimatedWaterBottle } from '../three'
import { Badge } from '../ui/Badge'
import { Button, IconButton } from '../ui/Button'
import { Heading, SpecText, Text } from '../ui/Typography'

/**
 * Inner stateful modal content keyed by product ID so image selection and
 * 3D preview mode reset cleanly whenever a different product is opened.
 */
function ProductModalContent({ product, onClose, onRequestQuote }) {
  const prefersReducedMotion = useReducedMotion()
  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const [viewMode, setViewMode] = useState('image')

  const gallery =
    product.images && product.images.length > 0
      ? product.images
      : [{ id: 'primary', label: 'Bottle View', src: product.image }]

  const activeImage = gallery[activeImageIdx] || gallery[0]
  const canShow3D = Boolean(product.supports3DPreview)
  const is3DMode = canShow3D && viewMode === '3d'

  const availableOptions = Array.isArray(product.availableOptions)
    ? product.availableOptions
    : []

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-ocean-deep/12 bg-pure-white shadow-water-lg"
    >
      {/* Top-Right Close Button */}
      <div className="absolute top-4 right-4 z-30">
        <IconButton
          icon={X}
          label="Close product details"
          variant="secondary"
          size="sm"
          onClick={onClose}
          data-testid="close-product-modal"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Large Visual Area (Floating Image Gallery or Optional 3D Bottle) */}
        <div className="relative flex flex-col justify-between bg-gradient-to-b from-ice-white via-water-blue/45 to-ice-white/80 p-6 sm:p-8 lg:col-span-6">
          {/* Top Visual Controls: Size Badge & Image / 3D Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 pr-12 lg:pr-0">
            <Badge tone="ocean" className="font-mono text-xs">
              {product.size} · Editable Sample
            </Badge>

            {canShow3D && (
              <div
                role="group"
                aria-label="Product preview mode"
                className="inline-flex items-center rounded-full border border-ocean-deep/10 bg-pure-white/90 p-1 shadow-water-sm"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('image')}
                  aria-pressed={!is3DMode}
                  data-testid="modal-mode-image"
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer',
                    !is3DMode
                      ? 'bg-ocean-deep text-pure-white'
                      : 'text-ocean-deep/75 hover:text-ocean-deep',
                  )}
                >
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Gallery</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  aria-pressed={is3DMode}
                  data-testid="modal-mode-3d"
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer',
                    is3DMode
                      ? 'bg-[#007B75] text-pure-white'
                      : 'text-ocean-deep/75 hover:text-ocean-deep',
                  )}
                >
                  <Box className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>3D Bottle</span>
                </button>
              </div>
            )}
          </div>

          {/* Center Large Visual Stage */}
          <div className="relative my-6 flex min-h-[290px] items-center justify-center sm:min-h-[360px]">
            {is3DMode ? (
              <AnimatedWaterBottle
                brandName={BRAND.name}
                heightClassName="h-[340px] sm:h-[380px]"
                className="w-full"
              />
            ) : (
              <div className="relative flex w-full flex-col items-center justify-center py-4">
                {/* Soft radial water ripple floor beneath floating bottle */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2"
                >
                  <span className="block h-10 w-44 rounded-[100%] border border-aqua-teal/25 bg-fresh-mint/20 animate-ripple-pulse" />
                </div>

                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage.id}
                    src={activeImage.src}
                    alt={`${product.name} — ${activeImage.label}`}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : {
                            opacity: 1,
                            scale: 1,
                            y: [0, -8, 0],
                          }
                    }
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.2 }
                        : {
                            opacity: { duration: 0.22 },
                            scale: { duration: 0.24 },
                            y: {
                              duration: 4.6,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            },
                          }
                    }
                    data-testid="modal-main-image"
                    className="relative z-10 h-60 w-60 rounded-[1.5rem] border border-pure-white/80 object-cover object-center shadow-water-lg sm:h-72 sm:w-72"
                  />
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Multi-Image Switcher Thumbnails (when multiple images exist & in Gallery mode) */}
          {!is3DMode && gallery.length > 1 && (
            <div
              className="flex flex-wrap items-center justify-center gap-2.5"
              role="group"
              aria-label="Switch product image"
            >
              {gallery.map((item, idx) => {
                const isSelected = idx === activeImageIdx
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-pressed={isSelected}
                    data-testid={`modal-thumb-${item.id}`}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-2xl border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer',
                      isSelected
                        ? 'border-aqua-teal bg-pure-white text-ocean-deep shadow-water-sm ring-1 ring-aqua-teal/30'
                        : 'border-ocean-deep/10 bg-pure-white/65 text-ocean-deep/70 hover:bg-pure-white hover:text-ocean-deep',
                    )}
                  >
                    <img
                      src={item.src}
                      alt=""
                      aria-hidden="true"
                      className="h-8 w-8 rounded-lg object-cover object-center"
                    />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Right: Centralized Product Information & Enquiry Actions */}
        <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6">
          <div>
            <span className="type-eyebrow text-[#007A74]">Product Details</span>
            <Heading id="product-modal-title" level={2} className="mt-2 pr-8 text-2xl sm:text-3xl">
              {product.name}
            </Heading>

            <Text className="mt-3">
              {product.description || product.shortDescription}
            </Text>

            {/* Size & Packaging Details Card */}
            <div className="mt-6 space-y-3 rounded-2xl border border-ocean-deep/10 bg-ice-white/60 p-4">
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="font-medium text-ocean-deep/70">Bottle Size</span>
                <SpecText className="font-semibold text-ocean-deep">
                  {product.size}
                </SpecText>
              </div>
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="inline-flex items-center gap-2 font-medium text-ocean-deep/70">
                  <Package className="h-4 w-4 text-aqua-teal" aria-hidden="true" />
                  Packaging Type
                </span>
                <SpecText className="text-right font-semibold text-ocean-deep">
                  {product.packagingType}
                </SpecText>
              </div>
              {product.packagingDetails && (
                <p className="border-t border-ocean-deep/8 pt-3 text-xs leading-relaxed text-ocean-deep/75">
                  {product.packagingDetails}
                </p>
              )}
            </div>

            {/* Available Options from Centralized Data */}
            <div className="mt-6">
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-ocean-deep/75">
                Available Options
              </h3>
              {availableOptions.length > 0 ? (
                <ul className="mt-3 space-y-2">
                  {availableOptions.map((option) => (
                    <li
                      key={option}
                      className="flex items-center gap-2.5 text-sm text-ocean-deep/85"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-aqua-teal"
                        aria-hidden="true"
                      />
                      <span>{option}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-ocean-deep/75">{product.availability}</p>
              )}
            </div>
          </div>

          {/* Enquiry & WhatsApp Actions */}
          <div className="mt-8 border-t border-ocean-deep/10 pt-6">
            <p className="mb-4 text-xs text-ocean-deep/75">
              {product.availability}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                type="button"
                variant="primary"
                size="md"
                fullWidth
                rightIcon={ArrowRight}
                onClick={() => onRequestQuote?.(product)}
                data-testid="modal-request-quote"
              >
                {product.enquiryCta || 'Request Quote'}
              </Button>

              <Button
                href={createWhatsAppEnquiryUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                variant="aqua"
                size="md"
                fullWidth
                leftIcon={MessageCircle}
                data-testid="modal-whatsapp-enquiry"
              >
                WhatsApp Enquiry
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/**
 * Accessible product detail modal for bottled water products.
 * Handles Escape key, backdrop click, close button, and background scroll locking.
 */
export function ProductModal({ product, onClose, onRequestQuote }) {
  useEffect(() => {
    if (!product) return undefined

    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.()
        return
      }
      if (event.key === 'Tab') {
        const dialog = document.querySelector('[data-testid="product-details-modal"]')
        if (!dialog) return
        const focusable = Array.from(
          dialog.querySelectorAll(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        )
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    const rafId = window.requestAnimationFrame(() => {
      const dialog = document.querySelector('[data-testid="product-details-modal"]')
      const firstButton = dialog?.querySelector('button')
      if (firstButton instanceof HTMLElement) {
        firstButton.focus({ preventScroll: true })
      }
    })

    return () => {
      window.cancelAnimationFrame(rafId)
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
      if (previousFocus && typeof previousFocus.focus === 'function' && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true })
      }
    }
  }, [product, onClose])

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          data-testid="product-details-modal"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-ocean-deep/45 backdrop-blur-sm"
          />

          <ProductModalContent
            key={product.id}
            product={product}
            onClose={onClose}
            onRequestQuote={onRequestQuote}
          />
        </div>
      )}
    </AnimatePresence>
  )
}
