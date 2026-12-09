"use client";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import Image from "next/image";
import { motion } from "framer-motion";
import { PrimaryButton } from "@/components/ui/primary-button";
import { homepage } from "@/src/data/homepage";

export const SmileCTASection = () => {
  const { donate } = homepage;
  const { title, body, stat, cta, image } = donate;

  return (
    <Section padding="md" background="cream">
      <Container size="xl">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          <div className="flex-1 lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center lg:text-left"
            >
              <h2 className="mb-6 font-heading font-semibold tracking-tight text-black text-5xl md:text-7xl leading-tight">
                {title}
              </h2>
              <p className="mb-8 text-lg md:text-xl text-muted leading-relaxed max-w-lg mx-auto lg:mx-0">
                {body}
              </p>
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-sm border border-black/10">
                <span className="text-2xl font-bold text-black">{stat.value}</span>
                <span className="text-sm font-medium text-muted uppercase tracking-wide">
                  {stat.label}
                </span>
              </div>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <PrimaryButton size="lg" href={cta.href}>
                  {cta.label}
                </PrimaryButton>
              </div>
            </motion.div>
          </div>
          <div className="flex-1 lg:w-1/2 relative">
            <div className="aspect-[3/2] w-full h-full rounded-xl overflow-hidden shadow-2xl border border-black/10">
              <Image
                src={image}
                alt="Children smiling"
                fill
                className="object-cover w-full h-full"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};
