"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { careers } from "@/src/data/careers";

export function InternshipsSection() {
  const { heading, subHeading, emphasis, paragraphs, links, note } = careers.internships;

  return (
    <Section padding="lg" background="white">
      <Container size="xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start mb-10">
          <div>
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-[#75ac39] text-white text-xs font-semibold tracking-wide uppercase">
              INTERNSHIPS AT BHUMI
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-black leading-tight mb-2">
              {heading}
            </h2>
            <h3 className="text-3xl md:text-4xl font-heading italic font-serif text-black mb-6">
              {emphasis}
            </h3>
            <p className="text-lg text-black/80 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: paragraphs[0].content }} />
            <p className="text-lg text-black/80 leading-relaxed mb-8" dangerouslySetInnerHTML={{ __html: paragraphs[1].content }} />
            <div className="flex flex-wrap gap-4 mb-8">
              {links.map((link, i) => (
                <a key={i} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#f4ac3b] text-white font-medium">
                  {link.label}
                </a>
              ))}
              <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#f4ac3b] text-white font-medium">
                Get Notified For New Roles
              </a>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
            <Image src="/images/home/impact/children.jpg" alt="Internship" fill className="object-cover" sizes="50vw" />
          </div>
        </div>
        <p className="text-lg text-black/80 italic mb-6">
          <strong>Note:</strong> {note}
        </p>
        <div className="space-y-4">
          <p className="text-lg font-bold text-[#f4ac3b]" dangerouslySetInnerHTML={{ __html: paragraphs[2].content }} />
          <p className="text-lg text-black/80">{paragraphs[3].content.replace(/<[^>]*>/g, "")}</p>
          <p className="text-lg text-black/80">{paragraphs[4].content.replace(/<[^>]*>/g, "")}</p>
          <p className="text-lg text-black/80">{paragraphs[5].content.replace(/<[^>]*>/g, "")}</p>
        </div>
      </Container>
    </Section>
  );
}

export default InternshipsSection;
