"use client";

import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { contact } from "@/src/data/contact";
import { fadeInUp } from "@/components/ui/animations";
import { motion } from "framer-motion";

export function ContactHero() {
  const { heading, subHeading } = contact.hero;

  return (
    <section className="relative min-h-[420px] flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('/images/contact/hero.jpg')" }}>
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4 px-6 py-20">
        <h1 className="text-5xl font-bold text-white">{heading}</h1>
        <p className="text-xl text-white/90">{subHeading}</p>
      </div>
    </section>
  );
}

export default ContactHero;
