import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { memo, useCallback, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Container } from '../../components/layout/Container'
import { Grid } from '../../components/layout/Grid'
import { Section } from '../../components/layout/Section'
import { ProductCard, ProductModal } from '../../components/products'
import { Eyebrow, Heading, Text } from '../../components/ui/Typography'
import { WaterSplash } from '../../components/water'
import {
  getConfiguredProducts,
  PRODUCT_CATEGORIES,
  PRODUCTS,
} from '../../data/products'
import { cn } from '../../utils/cn'
import { scrollToSection } from '../../utils/scroll'

const MemoProductCard = memo(ProductCard)

/**
 * Interactive bottled water showcase featuring configurable products,
 * category filters, detail modal, WhatsApp enquiry, and quote scroll actions.
 */
export function ProductsSection({
  products = PRODUCTS,
  onSelectQuoteProduct,
}) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const prefersReducedMotion = useReducedMotion()

  const configuredProducts = useMemo(
    () => getConfiguredProducts(products),
    [products],
  )

  // Only show filter tabs that contain configured products (plus All Products)
  const availableCategories = useMemo(() => {
    const activeCatSet = new Set(configuredProducts.map((item) => item.category))
    return PRODUCT_CATEGORIES.filter(
      (cat) => cat.id === 'all' || activeCatSet.has(cat.id),
    )
  }, [configuredProducts])

  const effectiveFilter = availableCategories.some((c) => c.id === activeFilter)
    ? activeFilter
    : 'all'

  const filteredProducts = useMemo(() => {
    if (effectiveFilter === 'all') return configuredProducts
    return configuredProducts.filter((item) => item.category === effectiveFilter)
  }, [configuredProducts, effectiveFilter])

  const handleRequestQuote = useCallback(
    (product) => {
      setSelectedProduct(null)
      if (onSelectQuoteProduct) {
        onSelectQuoteProduct(product)
      }

      if (pathname === '/') {
        scrollToSection('contact', { offset: 76 })
        window.history.replaceState(null, '', '/#contact')
        return
      }

      navigate('/#contact', {
        state: {
          prefilledProduct: product,
          prefillSeq: Date.now(),
        },
      })
    },
    [navigate, onSelectQuoteProduct, pathname],
  )

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null)
  }, [])

  return (
    <Section
      id="products"
      aria-labelledby="products-heading"
      surface="white"
      spacing="lg"
      className="scroll-mt-20"
    >
      {/* Subtle decorative flowing water ribbon */}
      <WaterSplash
        variant="ribbon"
        trigger="scroll"
        intensity="subtle"
        className="pointer-events-none absolute -top-10 -right-12 z-0 h-64 w-72 opacity-65 sm:h-80 sm:w-96"
      />

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Eyebrow>Bottled Water Lineup</Eyebrow>
          </div>
          <Heading id="products-heading" level={2} align="center" className="mt-4">
            Find Your Perfect Refreshment
          </Heading>
          <Text variant="lead" align="center" className="mt-4">
            Explore our bottled drinking water options for different supply requirements.
          </Text>
        </div>

        {/* Category Filter Tabs */}
        {availableCategories.length > 1 && (
          <div className="mt-10 flex flex-col items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter bottled water products by size category"
              className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-3xl border border-ocean-deep/10 bg-ice-white/85 p-1.5 shadow-water-sm sm:rounded-full"
            >
              {availableCategories.map((category) => {
                const isSelected = effectiveFilter === category.id
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(category.id)}
                    data-testid={`filter-tab-${category.id}`}
                    className={cn(
                      'relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 cursor-pointer sm:px-5 sm:text-sm',
                      isSelected
                        ? 'text-pure-white'
                        : 'text-ocean-deep/75 hover:text-ocean-deep',
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="products-filter-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 400, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-ocean-deep shadow-water-sm"
                      />
                    )}
                    <span className="relative z-10">{category.label}</span>
                  </button>
                )
              })}
            </div>

            <p className="font-mono text-xs text-ocean-deep/75" data-testid="filtered-count">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'configured option' : 'configured options'}
            </p>
          </div>
        )}

        {/* Responsive Product Grid */}
        {filteredProducts.length > 0 ? (
          <Grid cols={3} gap="lg" className="mt-10">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <MemoProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={setSelectedProduct}
                  onRequestQuote={handleRequestQuote}
                />
              ))}
            </AnimatePresence>
          </Grid>
        ) : (
          <div className="mt-10 rounded-3xl border border-ocean-deep/10 bg-ice-white/60 p-10 text-center">
            <Text align="center">
              No configured products available in this category yet. Update{' '}
              <code className="font-mono">src/data/products.js</code> to enable items.
            </Text>
          </div>
        )}
      </Container>

      {/* Product Details Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={handleCloseModal}
        onRequestQuote={handleRequestQuote}
      />
    </Section>
  )
}
