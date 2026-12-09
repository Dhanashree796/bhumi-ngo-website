"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeIn, fadeInUp } from "@/components/ui/animations";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PrimaryButton } from "@/components/ui/primary-button";
import { partner } from "@/src/data/partner";
import { images } from "@/src/data/images";

export const WhyPartnerSection = () => {
  const { heading, description, subNote, cta, reasons } = partner.whyPartner;
  const { reasons: reasonImages } = images.partner.csr.whyPartner;

  return (
    <Section padding="lg" background="white">
      <div id="why-partner">
        <Container size="xl">
          <motion.div
            variants={fadeIn}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="space-y-24"
          >
            <motion.div
              variants={fadeInUp}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center"
            >
              <SectionHeading title={heading} />
              <p className="text-lg md:text-xl text-black/80 leading-relaxed max-w-2xl mx-auto mb-8">
                {description}
              </p>
              <p className="text-lg md:text-xl text-black/80 leading-relaxed max-w-2xl mx-auto italic">
                {subNote}
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
            >
              {reasons.map((reason, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col gap-4 p-8 rounded-[24px] border border-black/10 bg-white"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl font-heading font-bold text-black tracking-tight">
                      {reason.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-heading font-semibold tracking-tight text-black leading-tight">
                    {reason.title}
                  </h3>
                  <p className="text-lg text-black/80 leading-relaxed">
                    {reason.description}
                  </p>
                  <div className="mt-4">
                    <Image
                      src={reasonImages[i].src}
                      alt={reasonImages[i].alt}
                      width="200"
                      height="150"
                      className="object-contain h-24 w-auto grayscale hover:grayscale-0 transition-all duration-300"
                      sizes="(max-width: 768px) 100vw, 25vw"
                      priority={i === 0}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-center"
            >
              <PrimaryButton size="lg" href={cta.href}>
                {cta.label}
              </PrimaryButton>
            </motion.div>
          </motion.div>
        </Container>
      </div>
    </Section>
  );
};

export default WhyPartnerSection;
