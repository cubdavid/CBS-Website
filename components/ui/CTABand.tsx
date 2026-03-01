import { Button } from "./Button";
import { Container } from "./Container";

interface CTABandProps {
  headline?: string;
  subtext?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTABand({
  headline = "Ready to bring structure and safety to your classrooms?",
  subtext =
    "Book a no-pressure discovery call. We'll learn about your school's needs and share exactly how our training works.",
  primaryLabel = "Book a Discovery Call",
  primaryHref = "/contact",
  secondaryLabel = "View Training Options",
  secondaryHref = "/services",
}: CTABandProps) {
  return (
    <section
      className="bg-charcoal py-20 sm:py-24"
      aria-label="Call to action"
    >
      <Container>
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5 text-balance leading-tight">
            {headline}
          </h2>
          <p className="text-lg text-white/65 mb-10 leading-relaxed">{subtext}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href={primaryHref} variant="primary" size="lg">
              {primaryLabel}
            </Button>
            <Button
              href={secondaryHref}
              variant="outline"
              size="lg"
              className="border-white/40 text-white hover:bg-white hover:text-charcoal hover:border-white"
            >
              {secondaryLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
