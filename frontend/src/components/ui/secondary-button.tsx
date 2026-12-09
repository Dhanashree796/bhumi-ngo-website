"use client";

import Link from "next/link";

export interface SecondaryButtonProps {
  href: string;
  size?: "sm" | "md" | "lg";
  variant?: "outline" | "text";
  children: React.ReactNode;
  className?: string;
}

const SIZE_CLASSES: Record<string, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3 text-base",
  lg: "px-9 py-4 text-lg",
};

export function SecondaryButton({
  href,
  size = "lg",
  variant = "outline",
  children,
  className,
}: SecondaryButtonProps) {
  const baseStyles =
    variant === "outline"
      ? "inline-flex items-center justify-center gap-2 border border-black/20 bg-white text-black rounded-full hover:bg-[#f7f6f0] transition-colors no-underline"
      : "inline-flex items-center gap-2 text-primary font-medium hover:underline transition-colors no-underline";

  return (
    <Link
      href={href}
      className={`${SIZE_CLASSES[size]} ${baseStyles} ${className ?? ""}`}
    >
      {children}
    </Link>
  );
}

export default SecondaryButton;
