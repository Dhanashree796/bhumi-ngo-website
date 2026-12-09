"use client";

import Image from "next/image";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";

export const WhoWeAreSection = () => {
  return (
    <Section padding="lg" background="white">
      <Container size="xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block mb-6 px-4 py-1.5 rounded-full bg-[#f4ac3b]/20 text-[#f4ac3b] text-xs font-semibold tracking-[0.15em] uppercase">
              WHO WE ARE
            </span>
            <Image src="/images/partner/girl-wand.svg" alt="Illustration" width={260} height={360} className="mt-8" />
          </div>
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-black leading-tight mb-6">
              Built for partnerships that
              <br />
              <span className="text-[#f4ac3b] italic font-serif">last longer than</span>{" "}
              <span className="text-[#75ac39] italic font-serif">a financial year.</span>
            </h2>
            <p className="text-lg text-black/70 leading-relaxed mb-6">
              Building Better Futures is more than an organization, we're a movement dedicated to creating sustainable, meaningful change for underserved communities across the globe. Through strategic philanthropy, grassroots partnerships, and hands-on volunteer engagement, we transform lives one initiative at a time.
            </p>
            <p className="text-lg text-black/70 leading-relaxed">
              Our approach is holistic and human-centered. We believe that lasting impact comes from empowering individuals with the tools, resources, and opportunities they need to thrive. By focusing on education, healthcare, and community development, we create ripple effects that extend far beyond our direct interventions.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
};
