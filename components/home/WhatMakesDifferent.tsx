import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { AnimateIn } from "@/components/ui/AnimateIn";

const differentiators = [
  {
    number: "01",
    title: "Scenario-Based Practice",
    description:
      "Teachers don't just hear about strategies—they rehearse them in realistic role-play scenarios before they need them in the moment.",
  },
  {
    number: "02",
    title: "Scripts Teachers Can Use Tomorrow",
    description:
      "Every session includes specific, tested language. Not vague frameworks. Actual words that reduce escalation and keep instruction moving.",
  },
  {
    number: "03",
    title: "Prevention + Response—Both",
    description:
      "Most training focuses on reaction. We train prevention routines and proactive systems alongside effective in-the-moment responses.",
  },
  {
    number: "04",
    title: "Built for Real Constraints",
    description:
      "Designed for classrooms with limited prep time, high caseloads, and real students. No lab-environment theory. Just practical strategies.",
  },
  {
    number: "05",
    title: "Gen Ed + Special Ed Integrated",
    description:
      "Our training is informed by both general and special education contexts—so every teacher on your team walks away with usable tools.",
  },
  {
    number: "06",
    title: "Administrator-Friendly Outcomes",
    description:
      "We build in pre/post measurement and provide a summary report your leadership team can use for evaluation, reporting, and planning.",
  },
];

export function WhatMakesDifferent() {
  return (
    <Section background="white" id="what-makes-different" aria-label="What makes this different">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: sticky heading */}
          <AnimateIn className="lg:sticky lg:top-28">
            <div className="text-[11px] font-bold uppercase tracking-widest text-primary mb-4">
              Our Approach
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-6 leading-tight text-balance">
              What Makes This Different
            </h2>
            <p className="text-charcoal/65 text-lg leading-relaxed mb-8">
              Plenty of PD sessions explain behavior concepts. We train your
              teachers to actually use them—under realistic conditions, before
              the next school day.
            </p>
            <blockquote className="bg-primary/7 border border-primary/15 rounded-2xl p-6">
              <p className="text-sm text-charcoal/72 leading-relaxed italic">
                &ldquo;The goal isn&rsquo;t a perfect classroom. The goal is a
                team that knows exactly what to say and do when it gets
                hard.&rdquo;
              </p>
            </blockquote>
          </AnimateIn>

          {/* Right: feature list */}
          <div className="flex flex-col gap-8">
            {differentiators.map((d, i) => (
              <AnimateIn key={d.number} delay={i * 70}>
                <div className="flex gap-5 group">
                  <div
                    className="text-2xl font-bold text-primary/22 leading-none pt-0.5 w-9 shrink-0 tabular-nums"
                    aria-hidden="true"
                  >
                    {d.number}
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal text-base mb-1.5 group-hover:text-primary transition-colors">
                      {d.title}
                    </h3>
                    <p className="text-sm text-charcoal/62 leading-relaxed">
                      {d.description}
                    </p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
