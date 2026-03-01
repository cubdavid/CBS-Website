import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { AnimateIn } from "@/components/ui/AnimateIn";

type Package = {
  name: string;
  duration: string;
  highlight: boolean;
  description: string;
  included: string[];
  logistics: string;
};

const packages: Package[] = [
  {
    name: "Half-Day Workshop",
    duration: "3–4 Hours",
    highlight: false,
    description:
      "A focused, high-impact session covering one or two behavior categories with live role-play practice. Ideal for PD half-days or grade-level team meetings.",
    included: [
      "Scenario-based role-play practice",
      "Prevention routines overview",
      "Response scripting reference card",
      "Digital resource pack",
      "One optional 60-min Zoom office-hours within 30 days",
    ],
    logistics: "Up to 30 participants · Standard classroom setup",
  },
  {
    name: "Full-Day Workshop",
    duration: "6–7 Hours",
    highlight: true,
    description:
      "Comprehensive coverage of all four behavior categories with extended scenario practice, team debrief, and action-planning time. Ideal for school-wide or district PD days.",
    included: [
      "All four behavior categories covered in depth",
      "Scenario-based role-play for every category",
      "Team-specific action planning session",
      "Full printed + digital resource pack",
      "One optional 60-min Zoom office-hours within 30 days",
      "Optional administrator debrief at end of day",
    ],
    logistics: "Up to 40 participants · Tables-and-chairs setup preferred",
  },
];

export function TrainingOptions() {
  return (
    <Section background="light" id="training-options" aria-label="Training options">
      <Container>
        <AnimateIn className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-4">
            Training Options
          </h2>
          <p className="text-charcoal/65 text-lg max-w-2xl mx-auto leading-relaxed">
            Flexible formats designed around your school&rsquo;s schedule and
            professional development structure.
          </p>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {packages.map((pkg, i) => (
            <AnimateIn key={pkg.name} delay={i * 120}>
              <article
                className={`relative rounded-2xl p-8 h-full flex flex-col ${
                  pkg.highlight
                    ? "bg-charcoal text-white shadow-2xl ring-1 ring-charcoal/10"
                    : "bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-shadow"
                }`}
                aria-label={pkg.name}
              >
                {pkg.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <span className="bg-primary text-white text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow">
                      Most Comprehensive
                    </span>
                  </div>
                )}

                <div className="mb-7 pt-2">
                  <div
                    className={`text-[11px] font-bold uppercase tracking-widest mb-2 ${
                      pkg.highlight ? "text-primary-light" : "text-primary"
                    }`}
                  >
                    {pkg.duration}
                  </div>
                  <h3
                    className={`text-2xl font-bold mb-3 ${
                      pkg.highlight ? "text-white" : "text-charcoal"
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      pkg.highlight ? "text-white/65" : "text-charcoal/62"
                    }`}
                  >
                    {pkg.description}
                  </p>
                </div>

                <ul
                  className="space-y-3 mb-8 flex-1"
                  aria-label={`${pkg.name} includes`}
                >
                  {pkg.included.map((item, j) => (
                    <li
                      key={j}
                      className={`flex items-start gap-3 text-sm leading-relaxed ${
                        pkg.highlight ? "text-white/78" : "text-charcoal/70"
                      }`}
                    >
                      <svg
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          pkg.highlight ? "text-primary-light" : "text-primary"
                        }`}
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
                      {item}
                    </li>
                  ))}
                </ul>

                <div
                  className={`text-xs mb-6 ${
                    pkg.highlight ? "text-white/42" : "text-charcoal/42"
                  }`}
                >
                  {pkg.logistics}
                </div>

                <Button
                  href="/contact"
                  variant={pkg.highlight ? "primary" : "outline"}
                  className="w-full justify-center"
                >
                  Inquire About This Option
                </Button>
              </article>
            </AnimateIn>
          ))}
        </div>

        {/* Pilot availability note */}
        <AnimateIn direction="fade">
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 bg-primary/8 border border-primary/15 text-primary text-sm font-medium px-5 py-2.5 rounded-full">
              <svg
                className="w-4 h-4 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
                />
              </svg>
              Pilot availability is limited — reach out early to hold your date
            </div>
          </div>
        </AnimateIn>
      </Container>
    </Section>
  );
}
