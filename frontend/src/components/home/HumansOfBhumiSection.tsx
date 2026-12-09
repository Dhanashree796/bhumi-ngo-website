"use client";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { homepage } from "@/src/data/homepage";
import { images } from "@/src/data/images";

export const HumansOfBhumiSection = () => {
  const { humansOfBhumi } = homepage;
  const { kicker, title, body, pullQuote, instagramLink, instagramLabel, stories } = humansOfBhumi;
  const humanImages = images.humansOfBhumi;

  return (
    <Section padding="md" background="cream">
      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center"
        >
          <span className="inline-block mb-4 text-xs font-semibold tracking-[0.15em] uppercase text-primary">
            {kicker}
          </span>
          <h2 className="mb-6 font-heading font-semibold tracking-tight text-black text-5xl md:text-7xl">
            {title}
          </h2>
          <p className="mb-10 text-lg md:text-xl text-muted leading-relaxed max-w-2xl mx-auto">
            {body}
          </p>
        </motion.div>

        <Swiper
          modules={[Navigation, Pagination]}
          slidesPerView={1}
          spaceBetween={24}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 32 },
            1024: { slidesPerView: 3, spaceBetween: 40 },
          }}
          navigation
          pagination={{ clickable: true }}
          className="my-12"
        >
          {stories.map((story, i) => (
            <SwiperSlide key={i} className="flex flex-col items-center p-4">
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center gap-4 max-w-sm"
              >
                <div className="relative w-32 h-32 overflow-hidden rounded-full border-4 border-white shadow-lg">
                  <Image
                    src={humanImages[i].src}
                    alt={humanImages[i].alt}
                    fill
                    className="object-cover w-full h-full"
                    sizes="128px"
                  />
                </div>
                <h3 className="font-heading font-semibold text-black text-lg">
                  {story.name}
                </h3>
                <p className="text-sm font-medium text-primary uppercase tracking-wide">
                  {story.role}
                </p>
                <p className="text-base text-muted leading-relaxed text-center max-w-xs">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        <blockquote className="mb-12 max-w-2xl mx-auto italic text-lg md:text-xl text-black leading-relaxed border-l-4 border-primary pl-6">
          &ldquo;{pullQuote}&rdquo;
        </blockquote>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-12 flex flex-col items-center gap-3 text-center"
        >
          <a
            href={instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#f39c12] text-white rounded-full text-sm font-medium hover:bg-[#e88a10] transition-colors no-underline"
          >
            {instagramLabel}
            <span className="text-[16px]">→</span>
          </a>
        </motion.div>
      </Container>
    </Section>
  );
};
