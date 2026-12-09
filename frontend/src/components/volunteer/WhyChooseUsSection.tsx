"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import Image from "next/image";
import { images } from "@/src/data/images";

export const WhyChooseUsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !imgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { y: 140 },
        {
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: imgRef.current,
            start: "top 90%",
            end: "top 40%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef}>
      <Section padding="lg" background="white">
        <Container size="xl">
          <h2 className="text-center text-5xl md:text-7xl font-heading font-bold tracking-tight mb-10">
            <span className="text-[#3b2f2f]">Why </span>
            <span className="text-[#75ac39]">Choose us?</span>
          </h2>
          <div ref={imgRef} className="w-[95%] mx-auto overflow-hidden rounded-2xl">
            <Image
              src={images.volunteer.whyChooseUs.src}
              alt={images.volunteer.whyChooseUs.alt}
              width={1600}
              height={533}
              className="w-full h-auto object-cover"
              sizes="95vw"
            />
          </div>
        </Container>
      </Section>
    </section>
  );
};
