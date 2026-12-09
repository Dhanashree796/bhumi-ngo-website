"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { PrimaryButton } from "@/components/ui/primary-button";
import { wstp } from "@/src/data/wstp";

export const IgniteSection = () => {
  const { kicker, heading, body, subCategories, cta } = wstp.ignite;

  return (
    <Section padding="lg" background="white" className="!bg-[#F4AB3B]">
      <div id="ignite">
        <Container size="xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 lg:grid-cols-[30%_70%] gap-8 lg:gap-16"
          >
            <div>
              <p className="text-lg font-bold text-white mb-1">Ignite+</p>
              <p className="text-sm font-semibold tracking-wide text-black uppercase">{kicker}</p>
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-black leading-tight mb-6">
                Better spaces to learn.
                <br />
                Better tools to grow.
              </h2>
              <p className="text-lg text-black/80 leading-relaxed mb-8">{body}</p>
              <div className="space-y-4 mb-8">
                {subCategories.map((cat, i) => (
                  <div key={i} className="bg-[#f7f6f0] rounded-2xl p-6">
                    <h3 className="text-xl font-heading font-bold text-black mb-2">{cat.title}</h3>
                    <p className="text-base text-black/70">{cat.description}</p>
                  </div>
                ))}
              </div>
              <PrimaryButton size="lg" href={cta.href}>
                {cta.label}
              </PrimaryButton>
            </div>
          </motion.div>
        </Container>
      </div>
    </Section>
  );
};
