import { PageIntro } from '../components/layout/PageIntro'
import { AnimatedWaterBottle } from '../components/three'
import { BRAND } from '../data/brand'
import { ProductsSection } from '../sections/home'

export function ProductsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Route · /products"
        title="Bottled Water Product Range"
        description="Inspect our interactive 3D bottle preview alongside our editable product showcase for retailers, hospitality buyers, and bulk supply enquiries."
        badgeText="Configurable formats: Small · Regular · Large · Bulk"
      >
        <div className="max-w-2xl">
          <AnimatedWaterBottle brandName={BRAND.name} />
        </div>
      </PageIntro>

      <ProductsSection />
    </>
  )
}
