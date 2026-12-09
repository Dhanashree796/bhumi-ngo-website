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

export const PartnerFinalCTA = () => {
  const { heading, body } = partner.finalCta;
  const { finalCta } = images.partner.csr;

  return (
    <Section padding="lg" background="cream">
      <div id="contact">
        <Container size="xl">
          <motion.div
            variants={fadeIn}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="lg:flex lg:items-center lg:gap-16 space-y-12 lg:space-y-0"
          >
            <div className="lg:w-1/2">
              <motion.div
                variants={fadeInUp}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-center lg:text-left mb-8 lg:mb-0"
              >
                <SectionHeading title={heading} center={false} />
                <p className="text-lg md:text-xl text-black/80 leading-relaxed max-w-lg lg:max-w-none mx-auto lg:mx-0 mb-12">
                  {body}
                </p>
                <PrimaryButton size="lg" href="/partner/csr#contact">
                  Begin a Conversation
                </PrimaryButton>
              </motion.div>
            </div>
            <div className="lg:w-1/2">
              <motion.div
                variants={fadeInUp}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative overflow-hidden rounded-[24px] aspect-[4/3] bg-[#f7f6f0] max-w-full mx-auto"
              >
                <Image
                  src={finalCta.src}
                  alt={finalCta.alt}
                  fill
                  className="object-cover w-full h-full"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </div>
    </Section>
  );
};

export default PartnerFinalCTA;
