import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { PageLayout, ScrollToTop, SplashScreen } from './components/layout'
import { SeoHead } from './components/seo/SeoHead'
import {
  EnquiryPage,
  HomePage,
  NotFoundPage,
  PackagingPage,
  ProductsPage,
  SupplyPage,
} from './pages'

export function App() {
  return (
    <BrowserRouter>
      <SplashScreen />
      <SeoHead />
      <ScrollToTop />
      <PageLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/packaging" element={<PackagingPage />} />
          <Route path="/supply" element={<SupplyPage />} />
          <Route path="/enquiry" element={<EnquiryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageLayout>
    </BrowserRouter>
  )
}

export default App
