"use client";

import { ExternalLink, Mail } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { contact } from "@/src/data/contact";
import { fadeInUp } from "@/components/ui/animations";
import { motion } from "framer-motion";

export function ContactCTASection() {
  const { kicker, heading, buttonLabel, mailtoUrl } = contact.cta;

  return (
    <Section background="white" padding="lg">
      <motion.div variants={fadeInUp} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 bg-primary rounded-2xl overflow-hidden relative">
          <div className="absolute inset-0 bg-primary/90" />
          <div className="relative z-10">
            <SectionHeading
              kicker={kicker}
              title={heading}
              center
              className="mb-8"
              titleClassName="text-white"
              subtitleClassName="text-primary/10"
            />
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={mailtoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center font-medium rounded-xl transition-colors bg-[#f39c12] hover:bg-[#e88a10] text-white px-8 py-4 text-lg no-underline"
              >
                {buttonLabel}
                <ExternalLink size={18} className="ml-2" />
              </a>
              <a
                href={`mailto:${contact.cta.mailto}`}
                className="text-sm text-primary/20 hover:text-white transition-colors no-underline"
              >
                <Mail size={16} className="mr-2" />
                Or write to {contact.cta.mailto}
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

export default ContactCTASection;
