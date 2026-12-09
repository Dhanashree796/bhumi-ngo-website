"use client";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import Image from "next/image";
import { PrimaryButton } from "@/components/ui/primary-button";
import { images } from "@/src/data/images";

export const WhyVolunteerSection = () => {
  return (
    <Section padding="lg" background="white">
      <Container size="xl">
        <div className="text-center mb-12">
          <span className="inline-block mb-4 px-5 py-2 rounded-full bg-[#f4ac3b] text-black text-xs font-semibold tracking-[0.15em] uppercase">
            Why Volunteer With Us
          </span>
          <h2 className="text-5xl md:text-7xl font-heading font-bold tracking-tight text-black leading-tight">
            More than a good deed.
          </h2>
          <p className="text-5xl md:text-7xl font-heading italic text-[#f4ac3b] leading-tight mt-2">
            Left Behind
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative h-[420px] md:h-[520px]">
            <div className="absolute left-0 top-0 w-[78%] h-[88%] rounded-2xl overflow-hidden">
              <Image
                src={images.volunteer.whyVolunteer.src}
                alt={images.volunteer.whyVolunteer.alt}
                fill
                className="object-cover"
                sizes="40vw"
              />
            </div>
            <div className="absolute right-0 bottom-0 w-[46%] h-[46%] rounded-2xl overflow-hidden border-8 border-white shadow-xl">
              <Image
                src={images.volunteer.programs.src}
                alt={images.volunteer.programs.alt}
                fill
                className="object-cover"
                sizes="25vw"
              />
            </div>
          </div>

          <div>
            <h3 className="text-3xl md:text-4xl font-heading font-bold tracking-tight text-black mb-6">
              <span className="text-[#f4ac3b]">Volunteering</span> with Bhumi isn&apos;t
            </h3>
            <p className="text-lg md:text-xl text-black/70 leading-relaxed max-w-[560px]">
              about ticking a box or padding a résumé. It&apos;s about doing something that{" "}
              <span className="text-[#75ac39] font-bold">genuinely moves the needle</span>, for a
              child who needs a mentor, for a community that needs a voice, and honestly, for
              yourself. The science is clear: volunteering improves mental wellbeing, builds
              social connection, and creates a lasting sense of purpose.
            </p>
          </div>
        </div>

        <div className="text-center mb-10">
          <p className="text-2xl md:text-3xl font-heading italic text-black leading-snug max-w-3xl mx-auto">
            &ldquo;Opportunities don&apos;t wait.{" "}
            <span className="text-[#f4ac3b]">
              Sometimes, you just need to say yes and figure it out on the way.
            </span>
            &rdquo;
          </p>
          <p className="text-sm text-black/70 mt-4">- Dhaksha Aniesh, Volunteer, Bhumi</p>
        </div>

        <div className="flex justify-center">
          <PrimaryButton size="lg" href="/volunteer">
            Start Your Journey
          </PrimaryButton>
        </div>
      </Container>
    </Section>
  );
};
