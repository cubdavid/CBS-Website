import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { AnimateIn } from "@/components/ui/AnimateIn";

const metrics = [
  {
    bold: "Teacher confidence",
    rest: "Pre/post self-report survey administered on the same day as the workshop",
  },
  {
    bold: "Classroom removals & dismissals",
    rest: "Tracked at 30 days post-training where school data is available",
  },
  {
    bold: "Disruption minutes per period",
    rest: "For schools that maintain existing behavior logs or referral tracking",
  },
  {
    bold: "Admin feedback trends",
    rest: "Gathered through the optional 30-day administrator check-in call",
  },
  {
    bold: "Consistency of routines",
    rest: "Teacher self-report at the 30-day follow-up on implementation fidelity",
  },
];

export function Measurement() {
  return (
    <Section background="charcoal" id="measurement" aria-label="Measurement and outcomes">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          {/* Left */}
          <AnimateIn>
            <div className="text-[11px] font-bold uppercase tracking-widest text-primary-light mb-4">
              Measurement & Outcomes
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight text-balance">
              We Track What Actually Matters
            </h2>
            <p className="text-white/62 text-lg leading-relaxed mb-8">
              Vague &ldquo;improvement&rdquo; claims aren&rsquo;t useful. We use
              a straightforward evaluation approach so you have real data to
              share with leadership—while being honest about what we can and
              can&rsquo;t attribute to a single workshop.
            </p>
            <div className="bg-white/7 border border-white/12 rounded-2xl p-6">
              <p className="text-sm text-white/68 leading-relaxed">
                <strong className="text-white font-semibold">
                  Honest caveat:
                </strong>{" "}
                Behavior change requires time and sustained system support
                beyond any single PD day. We measure what we can transparently
                and won&rsquo;t overstate the attribution of long-term outcomes
                to our training alone.
              </p>
            </div>
          </AnimateIn>

          {/* Right: metrics */}
          <div>
            <AnimateIn delay={100}>
              <h3 className="text-[11px] font-bold uppercase tracking-widest text-primary-light mb-6">
                What We Measure
              </h3>
            </AnimateIn>
            <ul className="space-y-3.5" aria-label="Measurement metrics">
              {metrics.map((m, i) => (
                <AnimateIn key={i} delay={140 + i * 75}>
                  <li className="flex items-start gap-4 bg-white/6 rounded-xl p-4 border border-white/8">
                    <div
                      className="mt-0.5 w-2 h-2 rounded-full bg-primary shrink-0 ring-2 ring-primary/30"
                      aria-hidden="true"
                    />
                    <div className="text-sm text-white/78 leading-relaxed">
                      <strong className="text-white font-medium">
                        {m.bold}:
                      </strong>{" "}
                      {m.rest}
                    </div>
                  </li>
                </AnimateIn>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
