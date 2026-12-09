export interface SectionProps {
  padding?: "sm" | "md" | "lg";
  background?: "white" | "cream";
  className?: string;
  children: React.ReactNode;
}

const PADDING_CLASSES: Record<string, string> = {
  sm: "py-20 px-4 sm:px-6 lg:px-8",
  md: "py-32 px-4 sm:px-6 lg:px-8",
  lg: "py-48 px-4 sm:px-6 lg:px-8",
};

const BACKGROUND_CLASSES: Record<string, string> = {
  white: "bg-white",
  cream: "bg-[#f7f6f0]",
};

export function Section({ padding = "md", background = "white", className, children }: SectionProps) {
  return (
    <section className={`${PADDING_CLASSES[padding]} ${BACKGROUND_CLASSES[background]} ${className || ""}`}>
      {children}
    </section>
  );
}

export default Section;
