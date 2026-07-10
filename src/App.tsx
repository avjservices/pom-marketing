import Header from './components/Header'
import Hero from './components/Hero'
import FeatureGrid from './components/FeatureGrid'
import ForParishes from './components/ForParishes'
import PlatformSection from './components/PlatformSection'
import SecuritySection from './components/SecuritySection'
import FlexibilitySection from './components/FlexibilitySection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import WhatsAppPopup from './components/WhatsAppPopup'

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <FeatureGrid />
        <ForParishes />
        <PlatformSection />
        <SecuritySection />
        <FlexibilitySection />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppPopup />
    </div>
  )
}
