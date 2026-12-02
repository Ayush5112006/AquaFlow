import { useCallback, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { WaterTransition, WaterWave } from '../components/water'
import {
  AboutSection,
  BulkEnquirySection,
  ContactSection,
  HeroSection,
  ProductsSection,
  QualityTrustSection,
  ScrollBottleExperience,
  SupplySection,
} from '../sections/home'

/**
 * Homepage composition connected cleanly by selective WaterTransition and WaterWave bridges.
 */
export function HomePage() {
  const { state } = useLocation()
  const [quoteSelection, setQuoteSelection] = useState({ product: null, seq: 0 })

  const handleSelectQuoteProduct = useCallback((product) => {
    setQuoteSelection((prev) => ({ product, seq: prev.seq + 1 }))
  }, [])

  const routedProduct = state?.prefilledProduct || null
  const routedSeq = state?.prefillSeq || 0
  const useLocalSelection = quoteSelection.seq > 0
  const activeQuoteProduct = useLocalSelection ? quoteSelection.product : routedProduct
  const activePrefillSeq = useLocalSelection ? quoteSelection.seq : routedSeq

  return (
    <>
      <HeroSection />
      <ScrollBottleExperience />
      <ProductsSection onSelectQuoteProduct={handleSelectQuoteProduct} />
      <WaterTransition
        from="white"
        to="water"
        variant="liquid"
        size="md"
        showDroplets
      />
      <AboutSection />
      <WaterTransition
        from="water"
        to="ice"
        variant="ripple"
        size="md"
        showRipple
      />
      <QualityTrustSection />
      <WaterTransition
        from="ice"
        to="ocean"
        variant="liquid"
        size="lg"
        showDroplets
        showBubbles
      />
      <SupplySection />
      <WaterTransition
        from="ocean"
        to="ocean"
        variant="ocean-crest"
        size="sm"
        showBubbles
      />
      <BulkEnquirySection />
      <WaterTransition
        from="ocean"
        to="ice"
        variant="ripple"
        size="lg"
        showRipple
        showDroplets
      />
      <ContactSection
        prefilledProduct={activeQuoteProduct}
        prefillSeq={activePrefillSeq}
      />
      <WaterWave from="ice" to="ocean" variant="layered" size="md" />
    </>
  )
}
