import { FloatingWhatsApp } from './FloatingWhatsApp'
import { Footer } from './Footer'
import { MobileQuickEnquiry } from './MobileQuickEnquiry'
import { Navbar } from './Navbar'

/**
 * Shared application shell wrapping navigation, main route viewport,
 * footer, floating WhatsApp action, and mobile quick enquiry CTA.
 */
export function PageLayout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col bg-pure-white text-ocean-deep">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ocean-deep focus:px-4 focus:py-2 focus:font-display focus:text-xs focus:font-semibold focus:text-pure-white focus:shadow-water-lg"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileQuickEnquiry />
    </div>
  )
}
