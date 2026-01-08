import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import DetectionSection from "@/components/detection-section"
import DisclaimerSection from "@/components/disclaimer-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <AboutSection />
      <DetectionSection />
      <DisclaimerSection />
      <Footer />
    </main>
  )
}
