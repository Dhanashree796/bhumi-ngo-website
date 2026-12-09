"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import Image from "next/image";
import { volunteer } from "@/src/data/volunteer";
import { images } from "@/src/data/images";

const stories = volunteer.stories.testimonials.slice(0, 5);

export const VolunteerStoriesSection = () => {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx1 = row1Ref.current ? gsap.context(() => {
      gsap.to(row1Ref.current, { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
    }, row1Ref) : null;
    const ctx2 = row2Ref.current ? gsap.context(() => {
      gsap.set(row2Ref.current, { xPercent: -50 });
      gsap.to(row2Ref.current, { xPercent: 0, duration: 36, ease: "none", repeat: -1 });
    }, row2Ref) : null;
    return () => { ctx1?.revert(); ctx2?.revert(); };
  }, []);

  const renderCard = (t: { name: string; role: string; quote: string }, i: number) => {
    const img = images.volunteer.stories[i % images.volunteer.stories.length];
    return (
      <div key={i} className="w-[360px] md:w-[420px] flex-shrink-0 bg-white rounded-2xl p-6 shadow-sm border border-black/5">
        <div className="text-[#75ac39] text-4xl font-serif leading-none mb-3">&ldquo;</div>
        <p className="text-base text-black/80 leading-relaxed mb-6">{t.quote}</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-heading font-semibold text-black">{t.name}</p>
            <p className="text-sm text-black/50">{t.role}</p>
          </div>
          <div className="relative w-12 h-12 rounded-lg overflow-hidden">
            <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="48px" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <Section padding="lg" background="white">
      <Container size="xl">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-black text-center mb-12">
          Volunteer Stories
        </h2>
        <div className="overflow-hidden space-y-6">
          <div ref={row1Ref} className="flex gap-6 w-max">
            {stories.map((t, i) => renderCard(t, i))}
            {stories.map((t, i) => renderCard(t, i + 10))}
          </div>
          <div ref={row2Ref} className="flex gap-6 w-max">
            {stories.map((t, i) => renderCard(t, i))}
            {stories.map((t, i) => renderCard(t, i + 10))}
          </div>
        </div>
      </Container>
    </Section>
  );
};
