import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { AnimateIn } from "@/components/ui/AnimateIn";

type BehaviorCard = {
  label: string;
  description: string;
  cardClass: string;
  labelClass: string;
  dotClass: string;
  bullets: string[];
};

const behaviors: BehaviorCard[] = [
  {
    label: "Task Avoidance",
    description:
      "When students actively delay or refuse to begin assigned work—through dawdling, distraction, or passive non-engagement.",
    cardClass: "bg-blue-50/60 border-blue-100",
    labelClass: "text-primary",
    dotClass: "bg-primary",
    bullets: [
      "Prevention routines: Clear task initiation cues and pre-correction scripts that reduce avoidance before it starts",
      "In-the-moment scripts: Calm, choice-based language to re-engage without power struggles",
      "Reset strategies: Brief sensory breaks and scaffolded re-entry to the task",
    ],
  },
  {
    label: "Refusal & Defiance",
    description:
      "Direct non-compliance, argumentative responses, or walk-aways from instruction that interrupt teaching and affect the whole class.",
    cardClass: "bg-indigo-50/60 border-indigo-100",
    labelClass: "text-indigo-600",
    dotClass: "bg-indigo-500",
    bullets: [
      "Prevention routines: Predictable structures, clear posted expectations, and proactive check-ins",
      "In-the-moment scripts: De-escalation language that preserves teacher authority and student dignity",
      "Reset strategies: Private redirection pathways and planned ignoring sequences",
    ],
  },
  {
    label: "Attention-Seeking Disruption",
    description:
      "Calling out, noise-making, clowning, or peer engagement during instruction that derails focus and reinforces itself.",
    cardClass: "bg-sky-50/60 border-sky-100",
    labelClass: "text-sky-600",
    dotClass: "bg-sky-500",
    bullets: [
      "Prevention routines: Proactive attention deposits and structured peer interaction windows",
      "In-the-moment scripts: Minimal attention responses that avoid reinforcing the disruption",
      "Reset strategies: Planned opportunities to earn positive attention built throughout the day",
    ],
  },
  {
    label: "Elopement",
    description:
      "Students leaving the designated learning area without permission—a safety concern that demands calm, consistent team-wide protocols.",
    cardClass: "bg-cyan-50/60 border-cyan-100",
    labelClass: "text-cyan-700",
    dotClass: "bg-cyan-600",
    bullets: [
      "Prevention routines: Environmental structuring, visual boundary cues, and predictable schedules",
      "In-the-moment scripts: Calm pursuit language that minimizes reinforcement of escape behavior",
      "Reset strategies: Safe re-entry protocols with built-in transition supports",
    ],
  },
];

export function WhatWeTrain() {
  return (
    <Section background="white" id="what-we-train" aria-label="What we train on">
      <Container>
        <AnimateIn className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-4">
            What We Train On
          </h2>
          <p className="text-charcoal/65 text-lg max-w-2xl mx-auto leading-relaxed">
            Four core behavior patterns. Practical prevention, response scripts,
            and reset strategies for each.
          </p>
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {behaviors.map((b, i) => (
            <AnimateIn key={b.label} delay={i * 90}>
              <article
                className={`rounded-2xl border p-7 h-full transition-all duration-300 hover:shadow-md ${b.cardClass}`}
                aria-label={b.label}
              >
                <div
                  className={`text-[11px] font-bold uppercase tracking-widest mb-2.5 ${b.labelClass}`}
                >
                  Behavior Category
                </div>
                <h3 className="text-xl font-bold text-charcoal mb-2.5">
                  {b.label}
                </h3>
                <p className="text-sm text-charcoal/62 mb-6 leading-relaxed">
                  {b.description}
                </p>
                <ul
                  className="space-y-3.5"
                  aria-label={`Training elements for ${b.label}`}
                >
                  {b.bullets.map((item, j) => {
                    const colonIdx = item.indexOf(": ");
                    const bold = item.slice(0, colonIdx);
                    const rest = item.slice(colonIdx + 2);
                    return (
                      <li
                        key={j}
                        className="flex gap-3 text-sm text-charcoal/72 leading-relaxed"
                      >
                        <span
                          className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${b.dotClass}`}
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="font-semibold text-charcoal/85">
                            {bold}:
                          </strong>{" "}
                          {rest}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </AnimateIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
