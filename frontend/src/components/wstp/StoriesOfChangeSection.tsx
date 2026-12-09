"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { wstp } from "@/src/data/wstp";

export const StoriesOfChangeSection = () => {
  const { stories } = wstp.stories;

  return (
    <Section padding="lg" background="white">
      <div id="stories">
        <Container size="xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <p className="text-sm font-bold tracking-[0.15em] uppercase text-[#f4ac3b] mb-2">
              STORIES OF CHANGE
            </p>
            <p className="text-lg font-semibold text-[#75ac39] mb-6">
              The people behind the progress
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-black leading-tight mb-6">
              What changes when a school grows?
            </h2>
            <p className="text-lg text-black/70 leading-relaxed max-w-2xl mx-auto">
              Hear from the students, educators, Fellows, and scholars whose experiences bring school transformation to life.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {stories.map((s, i) => (
              <div key={i} className="bg-[#FFF1DF] rounded-2xl p-6">
                <h3 className="text-xl font-heading font-bold text-black mb-2">{s.title}</h3>
                <p className="text-base text-black/70">{s.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </Section>
  );
};
