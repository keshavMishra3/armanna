import ServicesOverviewSection from "../../component/service/ServicesOverviewSection";
import DesignerConnectSection from "../../component/service/DesignerConnectSection";
import AboutCtaSection from "../../component/about/AboutCtaSection";

export default function ServicesPage() {
  return (
    <main className="flex flex-1 flex-col">
      <ServicesOverviewSection />
      <DesignerConnectSection />
      <AboutCtaSection />
    </main>
  );
}
