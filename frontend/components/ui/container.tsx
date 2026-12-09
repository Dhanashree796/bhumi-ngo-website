"use client";

import { cn } from "@/lib/design-tokens";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  paddingX?: string;
};

export const Container = ({
  children,
  className,
  size = "xl",
  paddingX = "px-4 sm:px-6 lg:px-8",
}: ContainerProps) => {
  const maxWidths: Record<string, string> = {
    sm: "max-w-[640px]",
    md: "max-w-[768px]",
    lg: "max-w-[1024px]",
    xl: "max-w-[1200px]",
    full: "max-w-full",
  };

  return (
    <div
      className={cn(
        "mx-auto w-full",
        paddingX,
        maxWidths[size],
        className,
      )}
    >
      {children}
    </div>
  );
};
