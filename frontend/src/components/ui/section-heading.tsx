export interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export function SectionHeading({ kicker, title, subtitle, center = true }: SectionHeadingProps) {
  const alignClasses = center ? "text-center mx-auto" : "text-left";
  const maxWidth = center ? "max-w-2xl" : "max-w-lg";

  return (
    <div className={`mb-12 ${alignClasses}`}>
      {kicker && (
        <span className="inline-block mb-4 text-xs font-semibold tracking-[0.15em] uppercase text-primary">
          {kicker}
        </span>
      )}
      <h2 className={`mb-6 font-heading font-semibold tracking-tight text-black text-5xl md:text-7xl leading-tight ${maxWidth} mx-auto`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg md:text-xl text-black/80 leading-relaxed ${maxWidth} mx-auto`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
