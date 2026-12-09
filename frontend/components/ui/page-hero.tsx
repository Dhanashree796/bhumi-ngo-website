"use client";

import { cn } from "@/lib/design-tokens";
import { fadeInUp } from "@/components/ui/animations";
import { motion } from "framer-motion";
import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";

type StatChip = {
  label: string;
  value: string;
  highlight?: boolean;
};

type PageHeroProps = {
  kicker?: string;
  title: string;
  subtitle?: string;
  stats?: StatChip[];
  cta?: {
    primary?: { label: string; href: string };
    secondary?: { label: string; href: string };
  };
  className?: string;
  contentClassName?: string;
  height?: "full" | "half" | "auto";
  backgroundColor?: string;
  backgroundImage?: string;
  center?: boolean;
};

export const PageHero = ({
  kicker,
  title,
  subtitle,
  stats,
  cta,
  className,
  contentClassName,
  height = "full",
  backgroundColor,
  backgroundImage,
  center = false,
}: PageHeroProps) => {
  const heightMap: Record<string, string> = {
    full: "min-h-screen",
    half: "min-h-[50vh]",
    auto: "min-h-auto",
  };

  return (
    <section
      className={cn(
        "relative w-full flex flex-col",
        heightMap[height],
        backgroundColor ? `bg-[${backgroundColor}]` : "bg-white",
        className,
      )}
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: backgroundImage ? "cover" : undefined,
        backgroundPosition: backgroundImage ? "center" : undefined,
      }}
    >
      {backgroundImage && (
        <div className="absolute inset-0 bg-black/20" />
      )}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "max-w-5xl mx-auto",
            center ? "text-center" : "text-left",
            contentClassName,
          )}
        >
          {kicker && (
            <motion.span
              className="inline-block mb-4 text-xs font-semibold tracking-[0.15em] uppercase text-primary"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {kicker}
            </motion.span>
          )}
          <motion.h1
            className={cn(
              "mb-6 block font-heading font-semibold tracking-tight text-black",
              center ? "mx-auto" : "",
            )}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            variants={fadeInUp}
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              className={cn(
                "mb-8 text-lg md:text-xl text-muted leading-relaxed max-w-2xl",
                center ? "mx-auto" : "",
              )}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              {subtitle}
            </motion.p>
          )}
          {stats && stats.length > 0 && (
            <motion.div
              className="flex flex-wrap items-center gap-8 md:gap-12 mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              {stats.map((stat, i) => (
                <span
                  key={i}
                  className={cn(
                    "flex items-baseline gap-2",
                    stat.highlight ? "text-primary font-bold" : "text-black",
                  )}
                >
                  <span className="text-2xl md:text-3xl font-semibold tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-sm uppercase tracking-wide text-muted">
                    {stat.label}
                  </span>
                </span>
              ))}
            </motion.div>
          )}
          {cta && (
            <motion.div
              className="flex flex-wrap items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              {cta.primary && (
                <PrimaryButton size="lg">{cta.primary.label}</PrimaryButton>
              )}
              {cta.secondary && (
                <SecondaryButton size="lg" variant="outline">
                  {cta.secondary.label}
                </SecondaryButton>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
