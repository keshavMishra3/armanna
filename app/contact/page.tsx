import ContactSection from "../../component/contact/ContactSection";
import AboutCtaSection from "../../component/about/AboutCtaSection";

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col">
      <ContactSection />
      <AboutCtaSection />
    </main>
  );
}
