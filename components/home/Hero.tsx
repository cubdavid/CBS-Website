import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const trustBullets = [
  "Practical role-play scenarios",
  "Gen Ed + Special Ed informed",
  "Administrator-friendly outcomes",
];

export function Hero() {
  return (
    <section
      className="relative bg-white overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-44 lg:pb-36"
      aria-label="Hero"
    >
      {/* Decorative background shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-primary/5 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-primary/4 -translate-x-1/3 translate-y-1/3" />
      </div>

      <Container>
        <div className="relative max-w-3xl">
          {/* Location label */}
          <div className="animate-fade-in mb-7">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-widest bg-primary/10 border border-primary/15 px-3.5 py-1.5 rounded-full">
              <span
                className="w-1.5 h-1.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              Louisville, KY · Virtual Sessions Available
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-slide-up animation-delay-100 text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold text-charcoal leading-[1.08] tracking-tight mb-6 text-balance">
            Less disruption.{" "}
            <span className="text-primary">More instruction.</span>
          </h1>

          {/* Sub-headline */}
          <p className="animate-slide-up animation-delay-200 text-lg sm:text-xl text-charcoal/68 leading-[1.65] mb-10 max-w-2xl">
            Hands-on, scenario-based training that equips teachers to prevent
            and respond to task refusal, defiance, attention-seeking behaviors,
            and elopement—without one-size-fits-all promises.
          </p>

          {/* CTA buttons */}
          <div className="animate-slide-up animation-delay-300 flex flex-col xs:flex-row gap-4 mb-14">
            <Button href="/contact" size="lg" aria-label="Book a discovery call">
              Book a Discovery Call
            </Button>
            <Button
              href="/services"
              variant="outline"
              size="lg"
              aria-label="View training options"
            >
              View Training Options
            </Button>
          </div>

          {/* Trust bullets */}
          <div
            className="animate-slide-up animation-delay-400 flex flex-col xs:flex-row flex-wrap gap-x-6 gap-y-2.5"
            aria-label="Trust indicators"
          >
            {trustBullets.map((bullet) => (
              <div
                key={bullet}
                className="flex items-center gap-2 text-sm text-charcoal/60"
              >
                <svg
                  className="w-4 h-4 text-primary shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
                {bullet}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
