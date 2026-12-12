import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DiscoverySimulator from "@/components/DiscoverySimulator";
import FeaturesBento from "@/components/FeaturesBento";
import WhySFinder from "@/components/WhySFinder";
import AppGallery from "@/components/AppGallery";
import PrivacyStrip from "@/components/PrivacyStrip";
import FooterCta from "@/components/FooterCta";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#07070A] text-[#F5F0E8]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <DiscoverySimulator />
        <WhySFinder />
        <FeaturesBento />
        <AppGallery />
        <PrivacyStrip />
      </main>
      <FooterCta />
    </div>
  );
}
