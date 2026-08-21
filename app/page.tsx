import HeroSection from "../component/home/HeroSection";
import AboutSection from "../component/home/AboutSection";
import ServicesSection from "../component/home/ServicesSection";
import KitchenRangeSection from "../component/home/KitchenRangeSection";
import KitchenLayoutsSection from "../component/home/KitchenLayoutsSection";
import VideoPromoSection from "../component/home/VideoPromoSection";
import ReasonsSection from "../component/home/ReasonsSection";
import DesignLegacySection from "../component/home/DesignLegacySection";
import TestimonialsSection from "../component/home/TestimonialsSection";
import DreamKitchenCtaSection from "../component/home/DreamKitchenCtaSection";
import FaqSection from "../component/home/FaqSection";
import FinalCtaSection from "../component/home/FinalCtaSection";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <KitchenRangeSection />
      <KitchenLayoutsSection />
      <VideoPromoSection />
      <ReasonsSection />
      <DesignLegacySection />
      <TestimonialsSection />
      <DreamKitchenCtaSection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
