"use client";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";

const logos = [
  "/images/partner/logos/HDFC-Bank.svg",
  "/images/partner/logos/Cognizant.svg",
  "/images/partner/logos/Goldman-Sachs.svg",
  "/images/partner/logos/Infosys.svg",
  "/images/partner/logos/Standard-Chartered.svg",
  "/images/partner/logos/Oracle.svg",
  "/images/partner/logos/TCS.svg",
];

export const TrustedOrganisationsSection = () => {
  return (
    <Section padding="lg" background="white">
      <div id="trusted-organisations">
        <Container size="xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-black leading-tight">
              Trusted by India's most
              <br />
              <span className="text-[#f4ac3b] italic font-serif">responsible organisations.</span>
            </h2>
          </div>
          <style>{`
            @keyframes marquee-left { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
            @keyframes marquee-right { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
            .marquee-left { animation: marquee-left 20s linear infinite; }
            .marquee-right { animation: marquee-right 20s linear infinite; }
          `}</style>
          <div className="overflow-hidden space-y-6">
            <div className="flex gap-12 marquee-left w-max">
              {[...logos, ...logos].map((src, i) => (
                <img key={i} src={src} alt="partner logo" className="h-12 w-auto" />
              ))}
            </div>
            <div className="flex gap-12 marquee-right w-max">
              {[...logos, ...logos].map((src, i) => (
                <img key={i} src={src} alt="partner logo" className="h-12 w-auto" />
              ))}
            </div>
          </div>
        </Container>
      </div>
    </Section>
  );
};
