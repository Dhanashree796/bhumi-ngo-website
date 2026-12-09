"use client";

import Link from "next/link";

export interface PrimaryButtonProps {
  href: string;
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
}

const SIZE_CLASSES: Record<string, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3 text-base",
  lg: "px-9 py-4 text-lg",
};

export function PrimaryButton({ href, size = "lg", children, className }: PrimaryButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 ${SIZE_CLASSES[size]} font-medium text-white bg-[#75ac39] rounded-full border border-transparent hover:bg-[#5d8c2e] transition-colors no-underline ${className ?? ""}`}
    >
      {children}
    </Link>
  );
}

export default PrimaryButton;
