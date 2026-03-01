type Background = "white" | "light" | "primary" | "charcoal";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  background?: Background;
  id?: string;
  "aria-label"?: string;
}

const backgroundClasses: Record<Background, string> = {
  white: "bg-white",
  light: "bg-slate-50",
  primary: "bg-primary",
  charcoal: "bg-charcoal",
};

export function Section({
  children,
  className = "",
  background = "white",
  id,
  "aria-label": ariaLabel,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`py-16 sm:py-20 lg:py-28 ${backgroundClasses[background]} ${className}`}
    >
      {children}
    </section>
  );
}
