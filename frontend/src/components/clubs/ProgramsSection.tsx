"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { PrimaryButton } from "@/components/ui/primary-button";

const panels = [
  { bg: "#f4ac3b", title: "Foundational Literacy and Numeracy", sub: "Weekend Learning Programme", desc: "Children participate in regular two-hour weekend sessions throughout the academic year, alongside short-term skill workshops. At Nakshatra, our annual celebration, they proudly showcase their talents.", img: "/images/clubs/programmes/foundational-literacy.jpg", cta: "BECOME A BHUMI VOLUNTEER" },
  { bg: "#fdf3d6", title: "Skill-Ed", sub: "Virtual Skill Development", desc: "Skill-Ed is a virtual skill development programme for youth aged 18–24. Volunteers provide technical, non-technical, and soft-skills training through flexible sessions from 6:00 to 9:00 PM, helping participants become job-ready.", img: "/images/clubs/programmes/skill-ed.jpg", cta: "SIGNUP" },
  { bg: "#f4ac3b", title: "Eco-Champs and Young Scientist", sub: "Environmental Education", desc: "Young Scientists is a one-time, 1.5-hour climate awareness workshop for Classes 5–9 in schools and shelter homes. Eco-Champs is a year-long school mentorship programme for Classes 6–8, nurturing young environmental champions to make sustainable choices at school, home, and in their communities.", img: "/images/clubs/programmes/eco-champs.jpg", cta: "REGISTER" },
  { bg: "#fdf3d6", title: "Environment", sub: "Bhumi Clubs", desc: "Bhumi Clubs drive hyperlocal action for environmental protection and preservation through cleanup drives in local parks, lakes, rivers, and beaches, alongside tree plantation drives and other green initiatives.", img: "/images/clubs/programmes/environment.jpg", cta: "JOIN BHUMI CLUBS" },
];

export const ProgramsSection = () => {
  return (
    <div className="py-12 space-y-10">
      {panels.map((p, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-[1200px] mx-auto rounded-2xl overflow-hidden shadow-lg flex flex-col md:flex-row"
          style={{ backgroundColor: p.bg }}
        >
          <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-black mb-2">{p.title}</h3>
            <p className="text-lg italic font-serif text-black/70 mb-4">{p.sub}</p>
            <p className="text-base md:text-lg text-black/80 leading-relaxed mb-6">{p.desc}</p>
            <div>
              <PrimaryButton size="md" href="#">{p.cta}</PrimaryButton>
            </div>
          </div>
          <div className="flex-1 relative min-h-[300px]">
            <Image src={p.img} alt={p.title} fill className="object-cover" sizes="50vw" />
          </div>
        </motion.div>
      ))}
    </div>
  );
};
