"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const rows = [
  { title: "Bhumi Fellowship", desc: "Strengthening learning, leadership, and school communities.", img: "/images/wstp/fellowship.jpg", leftImage: true },
  { title: "STEM Programme", desc: "Building curiosity through discovery and experimentation.", img: "/images/wstp/stem-programme.jpg", leftImage: false },
  { title: "Ignite+", desc: "Creating safer schools and better-equipped classrooms.", img: "/images/wstp/ignite-plus.jpg", leftImage: true },
  { title: "Bring Smiles Scholarship", desc: "Supporting the journey from school to higher education.", img: "/images/wstp/bring-smiles.jpg", leftImage: false },
];

export const ConnectedApproachSection = () => {
  return (
    <Section padding="lg" background="cream">
      <Container size="xl">
        <div className="text-center mb-16">
          <SectionHeading kicker="ONE CONNECTED APPROACH" title="Four ways to create lasting change." subtitle="School transformation takes people, places, and opportunities working together. Our four programmes support children through their school years and into what comes next." center />
        </div>
        <div className="space-y-10">
          {rows.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="max-w-5xl mx-auto bg-white rounded-2xl overflow-hidden shadow-sm flex flex-col md:flex-row"
            >
              {r.leftImage ? (
                <>
                  <div className="relative md:w-1/2 min-h-[280px]">
                    <Image src={r.img} alt={r.title} fill className="object-cover" sizes="50vw" />
                  </div>
                  <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <h3 className="text-3xl md:text-4xl font-heading font-bold text-[#f4ac3b] mb-3">{r.title}</h3>
                    <p className="text-lg text-black/70">{r.desc}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <h3 className="text-3xl md:text-4xl font-heading font-bold text-[#f4ac3b] mb-3">{r.title}</h3>
                    <p className="text-lg text-black/70">{r.desc}</p>
                  </div>
                  <div className="relative md:w-1/2 min-h-[280px]">
                    <Image src={r.img} alt={r.title} fill className="object-cover" sizes="50vw" />
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};
