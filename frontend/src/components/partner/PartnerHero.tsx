"use client";

import Image from "next/image";
import { PrimaryButton } from "@/components/ui/primary-button";
import { CountUp } from "@/components/ui/count-up";

const slides = [
  { src: "/images/partner/csr-volunteering-01.jpg", alt: "Corporate volunteering" },
  { src: "/images/partner/csr-education-02.jpg", alt: "Education support" },
  { src: "/images/partner/csr-community-03.jpg", alt: "Community development" },
];

export const PartnerHero = () => {
  return (
    <section className="px-0 md:px-8 py-0 md:py-8">
      <div className="md:max-w-[1400px] md:mx-auto rounded-none md:rounded-[30px] bg-[#95d36e] px-5 md:px-14 py-10 md:py-14" style={{ minHeight: 700 }}>
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 items-center">
          <div>
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-[#2b2b2b] text-white text-xs font-semibold tracking-wide">
              CSR & Corporate Partnerships
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight mb-6 md:mb-8">
              <span className="text-white">Where your </span>
              <span className="text-[#2b2b2b]">CSR</span>
              <br />
              <span className="text-[#2b2b2b] font-bold">investment becomes</span>
              <br />
              <span className="text-white italic font-serif">measurable change.</span>
            </h1>
            <p className="text-white font-bold text-base md:text-[20px] leading-snug md:leading-relaxed max-w-xl mb-6 md:mb-10">
              Bhumi partners with India's leading corporations to deliver whole-school transformation, education infrastructure, and employee volunteering programmes, at the scale your CSR mandate demands.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <PrimaryButton size="lg" href="/contact">
                Begin a Conversation
              </PrimaryButton>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-black text-white text-sm font-medium"
              >
                Download the Corporate Volunteering Survey Report
              </a>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-10">
            <div className="space-y-8">
              <div>
                <p className="text-[36px] md:text-[52px] font-heading font-bold text-[#f4ac3b] leading-none"><CountUp target={50000} suffix="+" /></p>
                <p className="text-lg text-black/60 mt-3">Children Reached Annually</p>
              </div>
              <div className="border-t border-black/10 pt-8">
                <p className="text-[36px] md:text-[52px] font-heading font-bold text-[#f4ac3b] leading-none"><CountUp target={15} suffix="+" /></p>
                <p className="text-lg text-black/60 mt-3">States of Operation</p>
              </div>
              <div className="border-t border-black/10 pt-8">
                <p className="text-[36px] md:text-[52px] font-heading font-bold text-[#f4ac3b] leading-none"><CountUp target={1} suffix=" Lakh+" /></p>
                <p className="text-lg text-black/60 mt-3">Corporate Volunteers</p>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes csr-marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
          .csr-marquee { animation: csr-marquee 18s linear infinite; }
          @media (prefers-reduced-motion: reduce) { .csr-marquee { animation: none; } }
        `}</style>
        <div className="mt-10 overflow-hidden rounded-2xl">
          <div className="flex gap-6 csr-marquee w-max">
            {[...slides, ...slides].map((s, i) => (
              <div key={i} className="relative w-[640px] aspect-[16/9] flex-shrink-0 rounded-2xl overflow-hidden">
                <Image src={s.src} alt={s.alt} fill className="object-cover" sizes="640px" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
