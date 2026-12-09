import { Metadata } from "next";
import { ContactHero } from "@/src/components/contact/ContactHero";
import { GeneralSupportSection } from "@/src/components/contact/GeneralSupportSection";
import { ContactCTASection } from "@/src/components/contact/ContactCTASection";
import { ChildProtectionContactSection } from "@/src/components/contact/ChildProtectionContactSection";
import { RegionalOfficesSection } from "@/src/components/contact/RegionalOfficesSection";

export const metadata: Metadata = {
  title: "Contact Bhumi - Connect With Our Team",
  description:
    "Get in touch with Bhumi for volunteering, partnerships, careers, donations, and other enquiries. Connect with our team to learn more about our work.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white text-black">
      <main className="flex-1">
        <ContactHero />
        <div className="h-[60px] bg-white" />
        <GeneralSupportSection />
        <ContactCTASection />
        <ChildProtectionContactSection />
        <RegionalOfficesSection />
      </main>
    </div>
  );
}
