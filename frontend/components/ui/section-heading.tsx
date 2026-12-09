"use client";

import { cn } from "@/lib/design-tokens";

type SectionHeadingProps = {
  kicker?: string;
  title: string;
  subtitle?: string;
  className?: string;
  titleClassName?: string;
  kickerClassName?: string;
  subtitleClassName?: string;
  center?: boolean;
  as?: "h1" | "h2" | "h3";
};

const HeadingMap: Record<string, string> = {
  h1: "text-7xl md:text-10xl font-semibold tracking-tight leading-tight",
  h2: "text-5xl md:text-7xl font-semibold tracking-tight leading-tight",
  h3: "text-3xl md:text-5xl font-semibold tracking-tight leading-tight",
};

export const SectionHeading = ({
  kicker,
  title,
  subtitle,
  className,
  titleClassName,
  kickerClassName,
  subtitleClassName,
  center = false,
  as = "h2",
}: SectionHeadingProps) => {
  const Tag = as as React.ElementType;

  return (
    <div className={cn("flex flex-col", center ? "items-center text-center" : "items-start", className)}>
      {kicker && (
        <span
          className={cn(
            "inline-block mb-4 text-xs font-semibold tracking-[0.15em] uppercase text-primary",
            kickerClassName,
          )}
        >
          {kicker}
        </span>
      )}
      <Tag
        className={cn(
          "block mb-6 font-heading font-semibold tracking-tight text-black",
          HeadingMap[as],
          titleClassName,
        )}
      >
        {title}
      </Tag>
      {subtitle && (
        <p
          className={cn(
            "text-lg md:text-xl text-muted leading-relaxed max-w-2xl",
            center ? "mx-auto" : "",
            subtitleClassName,
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
