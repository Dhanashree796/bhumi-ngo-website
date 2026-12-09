"use client";

import Image from "next/image";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";

const stats = [
  { n: "20+", l: "YEARS OF EDUCATION IMPACT" },
  { n: "150+", l: "CORPORATE PARTNERSHIPS" },
  { n: "40cr+", l: "CSR FUNDS MANAGED" },
  { n: "98%", l: "PARTNER RENEWAL RATE" },
];

export const PartnerImpactSection = () => {
  return (
    <Section padding="lg" background="white">
      <Container size="xl">
        <div className="rounded-2xl overflow-hidden mb-8">
          <div className="relative w-full aspect-[16/9]">
            <Image src="/images/partners/csr-impact.jpg" alt="Corporate volunteering" fill className="object-cover" sizes="100vw" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="bg-[#E8F3DC] rounded-2xl p-8 text-center">
              <p className="text-4xl md:text-5xl font-heading font-bold text-black mb-2">{s.n}</p>
              <p className="text-sm font-semibold text-[#75ac39] uppercase tracking-wide">{s.l}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};
