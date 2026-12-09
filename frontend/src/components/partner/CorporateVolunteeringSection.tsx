"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";

const formats = [
  "Half-day team events",
  "Full-day immersions",
  "Annual volunteer days",
  "Weekend cohorts",
  "Month-long campaigns",
  "Year-round programmes",
  "Town halls & awareness drives",
  "Custom-designed formats",
];

const stats = [
  { n: "1 LAKH+", l: "Corporate Volunteers Mobilised" },
  { n: "1,200+", l: "Volunteering Events Delivered" },
  { n: "92%", l: "Volunteer Satisfaction Score" },
  { n: "4.8/5", l: "Average Experience Rating" },
];

export const CorporateVolunteeringSection = () => {
  return (
    <Section padding="lg" background="white">
      <Container size="xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-10">
          <div>
            <h3 className="text-4xl md:text-5xl font-heading font-bold leading-tight">
              <span className="text-[#f4ac3b]">Volunteering formats</span> we deliver
            </h3>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
            <Image src="/images/partners/water-filtration.jpg" alt="Water filtration" fill className="object-cover" sizes="50vw" />
          </div>
        </div>
        <div className="flex flex-wrap gap-3 mb-12">
          {formats.map((f, i) => (
            <span key={i} className="px-4 py-2 rounded-lg bg-[#f7f6f0] border border-[#f4ac3b]/30 text-[#f4ac3b] font-semibold text-sm">
              {f}
            </span>
          ))}
        </div>
      </Container>
      <div className="bg-[#75ac39] py-16">
        <Container size="xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <div key={i}>
                <p className="text-4xl md:text-5xl font-heading font-bold text-white">{s.n}</p>
                <p className="text-sm text-white/90 uppercase mt-2">{s.l}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </Section>
  );
};
