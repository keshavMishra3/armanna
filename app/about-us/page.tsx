import WhyArmanaaSection from "../../component/about/WhyArmanaaSection";
import DeliveryTimelineSection from "../../component/about/DeliveryTimelineSection";
import AboutCtaSection from "../../component/about/AboutCtaSection";

export default function AboutUsPage() {
  return (
    <main className="flex flex-1 flex-col">
      <WhyArmanaaSection />
      <DeliveryTimelineSection />
      <AboutCtaSection />
    </main>
  );
}
