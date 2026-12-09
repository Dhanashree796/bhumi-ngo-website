"use client";

import Link from "next/link";
import { MapPin, ExternalLink } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { contact } from "@/src/data/contact";
import { fadeInUp } from "@/components/ui/animations";
import { motion } from "framer-motion";

export function RegionalOfficesSection() {
  const { heading, offices } = contact.regionalOffices;

  return (
    <Section background="white" padding="lg">
      <motion.div variants={fadeInUp} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <div className="text-center mb-12">
          <span className="inline-block bg-[#FCE5D5] rounded-[14px] px-8 py-4 text-4xl font-bold text-[#171717]">
            {heading}
          </span>
        </div>

        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {offices.map((office) => (
            <div key={office.name} className="bg-white p-8 rounded-xl border border-black/10 shadow-sm">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-1 block">
                    {office.name}
                  </span>
                  <p className="text-lg font-medium text-black leading-relaxed">
                    {office.address}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Bhumi+3%2F2+Karpaga+Vinayagar+Koil+Street+Alandur+Chennai+600016"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors no-underline"
                >
                  View on Google Maps
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg font-medium text-black/80 mb-4">Have Questions? Check our FAQs</p>
          <Link href={offices[0]?.faqHref || "/about/faq"} className="inline-flex items-center gap-2 bg-[#F39A16] text-white px-6 py-3 rounded-full">
            Check our FAQs
          </Link>
        </div>
      </motion.div>
    </Section>
  );
}

export default RegionalOfficesSection;
