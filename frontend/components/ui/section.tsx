"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/design-tokens";
import { fadeInUp } from "@/components/ui/animations";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  padding?: "sm" | "md" | "lg";
  background?: "primary" | "accent-light" | "cream" | "white" | "none";
  animate?: boolean;
};

export const Section = ({
  children,
  className,
  padding = "md",
  background = "white",
  animate = true,
}: SectionProps) => {
  const paddingMap: Record<string, string> = {
    sm: "py-[64px]",
    md: "py-[96px]",
    lg: "py-[128px]",
  };

  const backgroundMap: Record<string, string> = {
    primary: "bg-primary text-white",
    "accent-light": "bg-accent-light",
    cream: "bg-cream",
    white: "bg-white",
    none: "bg-transparent",
  };

  return (
    <motion.section
      className={cn(
        "relative w-full overflow-hidden",
        paddingMap[padding],
        backgroundMap[background],
        className,
      )}
      initial="hidden"
      animate={animate ? "visible" : "hidden"}
      variants={fadeInUp}
    >
      {children}
    </motion.section>
  );
};
