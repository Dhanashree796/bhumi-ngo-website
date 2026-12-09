"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { wstp } from "@/src/data/wstp";

export const STEMSection = () => {
  const { kicker, heading, body } = wstp.stem;

  return (
    <Section padding="lg" background="white">
      <div id="stem">
        <Container size="xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 lg:grid-cols-[30%_70%] gap-8 lg:gap-16 items-center"
          >
            <div>
              <p className="text-lg font-bold text-[#f4ac3b] mb-1">STEM Programme</p>
              <p className="text-sm font-semibold tracking-wide text-[#75ac39] uppercase">{kicker}</p>
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-black leading-tight mb-6">
                Make room for questions.
                <br />
                Make learning come alive.
              </h2>
              <p className="text-lg text-black/80 leading-relaxed">{body}</p>
            </div>
          </motion.div>
        </Container>
      </div>
    </Section>
  );
};
