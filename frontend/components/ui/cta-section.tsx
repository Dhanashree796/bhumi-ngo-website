"use client";

import { cn } from "@/lib/design-tokens";
import { fadeInUp } from "@/components/ui/animations";
import { motion } from "framer-motion";
import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";

type CTASectionProps = {
  kicker?: string;
  title: string;
  subtitle?: string;
  stat?: { value: string; label: string };
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  className?: string;
  backgroundColor?: string;
  center?: boolean;
  buttonLayout?: "row" | "stack";
};

export const CTASection = ({
  kicker,
  title,
  subtitle,
  stat,
  primary,
  secondary,
  className,
  backgroundColor = "cream",
  center = true,
  buttonLayout = "row",
}: CTASectionProps) => {
  return (
    <motion.section
      className={cn(
        "relative w-full overflow-hidden",
        "py-[96px] px-4 sm:px-6 lg:px-8",
        backgroundColor === "cream" ? "bg-cream" : "",
        backgroundColor === "primary" ? "bg-primary text-white" : "",
        className,
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      variants={fadeInUp}
    >
      <div
        className={cn(
          "max-w-3xl mx-auto",
          center ? "text-center" : "text-left",
        )}
      >
        {kicker && (
          <span className="inline-block mb-4 text-xs font-semibold tracking-[0.15em] uppercase text-primary">
            {kicker}
          </span>
        )}
        <h2 className="mb-6 font-heading font-semibold tracking-tight text-black text-5xl md:text-7xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mb-8 text-lg md:text-xl text-muted leading-relaxed max-w-xl">
            {subtitle}
          </p>
        )}
        {stat && (
          <div className={cn("mb-10 flex items-center justify-center gap-4", center ? "" : "justify-start")}>
            <span className="text-3xl md:text-4xl font-bold text-black">
              {stat.value}
            </span>
            <span className="text-sm uppercase tracking-wide text-muted">
              {stat.label}
            </span>
          </div>
        )}
        <div
          className={cn(
            "flex flex-wrap items-center justify-center gap-4",
            buttonLayout === "stack" ? "flex-col" : "",
            center ? "" : "justify-start",
          )}
        >
          {primary && (
            <PrimaryButton size="lg">{primary.label}</PrimaryButton>
          )}
          {secondary && (
            <SecondaryButton size="lg" variant="outline">
              {secondary.label}
            </SecondaryButton>
          )}
        </div>
      </div>
    </motion.section>
  );
};
