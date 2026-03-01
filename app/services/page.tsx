import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { AnimateIn } from "@/components/ui/AnimateIn";

export const metadata: Metadata = {
  title: "Training Options",
  description:
    "Half-day and full-day hands-on behavior training workshops for school teams. Scenario-based, practical, and built for real classrooms in Louisville, KY and surrounding areas.",
};

const packages = [
  {
    name: "Half-Day Workshop",
    duration: "3–4 Hours",
    highlight: false,
    description:
      "A focused, scenario-rich session covering one or two behavior categories. Ideal for grade-level PD, late-start mornings, or half-day professional development slots.",
    agenda: [
      "Welcome + framing: what this training is and isn't",
      "Behavior category deep-dive (1–2 categories)",
      "Prevention routine walkthrough and implementation planning",
      "Live role-play scenario practice in pairs/triads",
      "Response script review and Q&A",
      "Closing: 30-day action commitment + resource distribution",
    ],
    logistics: [
      "Group size: up to 30 participants",
      "Room setup: standard classroom or conference-style seating",
      "Materials: provided (printed reference cards + digital pack)",
      "Facilitator need: one laptop + projector/display",
    ],
    included: [
      "Scenario-based role-play practice",
      "Response scripting reference card",
      "Digital resource pack (PDF + editable)",
      "One optional 60-min Zoom office-hours within 30 days of training",
    ],
  },
  {
    name: "Full-Day Workshop",
    duration: "6–7 Hours",
    highlight: true,
    description:
      "Comprehensive coverage of all four behavior categories with deep scenario practice, team debrief, and system-building time. Best for school-wide PD days or district professional development.",
    agenda: [
      "Welcome + framing: approach, values, and what to expect",
      "Morning block: Task avoidance + Refusal/Defiance (with scenario practice)",
      "Lunch break",
      "Afternoon block: Attention-seeking disruption + Elopement (with scenario practice)",
      "Team-based action planning session",
      "Implementation commitments and peer accountability pairs",
      "Closing + resource distribution",
      "Optional: administrator debrief (30–45 min after session)",
    ],
    logistics: [
      "Group size: up to 40 participants",
      "Room setup: tables-and-chairs preferred (not auditorium-style)",
      "Materials: provided (printed full resource pack + digital)",
      "Catering: not included; recommend lunch break of 45–60 min",
      "Facilitator need: one laptop + projector/display",
    ],
    included: [
      "All four behavior categories covered in depth",
      "Scenario-based role-play for every category",
      "Team-specific action planning session",
      "Full printed + digital resource pack",
      "One optional 60-min Zoom office-hours within 30 days",
      "Optional administrator debrief at end of day",
    ],
  },
];

const notItems = [
  "Not a PBIS framework replacement or behavior intervention plan (BIP) service",
  "Not a clinical mental health or crisis counseling service",
  "Not a one-time solution—ongoing system support is the school's responsibility",
  "Not able to guarantee specific student outcome changes from a single session",
  "Not appropriate as a substitute for IEP-mandated behavior services",
];

const isItems = [
  "Practical, scenario-based professional development for teaching teams",
  "Evidence-aligned strategies drawn from applied behavior analysis and positive behavior supports",
  "Hands-on training that prioritizes dignity, calm, and keeping instruction moving",
  "A measurable, documented PD experience with pre/post data",
  "Adaptable to elementary, middle, and high school contexts",
];

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-white pt-28 pb-14 sm:pt-36 sm:pb-16 border-b border-slate-100">
        <Container>
          <AnimateIn>
            <div className="text-[11px] font-bold uppercase tracking-widest text-primary mb-4">
              What We Offer
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-charcoal mb-5 text-balance leading-tight">
              Training Options
            </h1>
            <p className="text-lg text-charcoal/65 max-w-2xl leading-relaxed">
              Two flexible workshop formats. Both rooted in scenario-based
              practice and built around real classroom constraints.
            </p>
          </AnimateIn>
        </Container>
      </section>

      {/* Packages */}
      <Section background="light">
        <Container>
          <div className="flex flex-col gap-12">
            {packages.map((pkg, i) => (
              <AnimateIn key={pkg.name} delay={i * 100}>
                <article
                  className={`rounded-2xl p-8 lg:p-10 ${
                    pkg.highlight
                      ? "bg-charcoal text-white"
                      : "bg-white border border-slate-100"
                  }`}
                  aria-label={pkg.name}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Left: overview */}
                    <div className="lg:col-span-1">
                      <div
                        className={`text-[11px] font-bold uppercase tracking-widest mb-2 ${
                          pkg.highlight ? "text-primary-light" : "text-primary"
                        }`}
                      >
                        {pkg.duration}
                      </div>
                      <h2
                        className={`text-2xl font-bold mb-4 ${
                          pkg.highlight ? "text-white" : "text-charcoal"
                        }`}
                      >
                        {pkg.name}
                      </h2>
                      <p
                        className={`text-sm leading-relaxed mb-7 ${
                          pkg.highlight ? "text-white/65" : "text-charcoal/62"
                        }`}
                      >
                        {pkg.description}
                      </p>
                      <Button
                        href="/contact"
                        variant={pkg.highlight ? "primary" : "outline"}
                        className="w-full justify-center"
                      >
                        Inquire About This
                      </Button>
                    </div>

                    {/* Middle: agenda */}
                    <div>
                      <h3
                        className={`text-xs font-semibold uppercase tracking-wider mb-4 ${
                          pkg.highlight ? "text-primary-light" : "text-primary"
                        }`}
                      >
                        Sample Agenda
                      </h3>
                      <ol className="space-y-3">
                        {pkg.agenda.map((item, j) => (
                          <li
                            key={j}
                            className={`flex gap-3 text-sm leading-relaxed ${
                              pkg.highlight
                                ? "text-white/75"
                                : "text-charcoal/68"
                            }`}
                          >
                            <span
                              className={`text-xs font-bold mt-0.5 w-5 shrink-0 tabular-nums ${
                                pkg.highlight
                                  ? "text-primary-light"
                                  : "text-primary"
                              }`}
                              aria-hidden="true"
                            >
                              {j + 1}.
                            </span>
                            {item}
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Right: logistics + included */}
                    <div className="flex flex-col gap-7">
                      <div>
                        <h3
                          className={`text-xs font-semibold uppercase tracking-wider mb-4 ${
                            pkg.highlight
                              ? "text-primary-light"
                              : "text-primary"
                          }`}
                        >
                          Logistics
                        </h3>
                        <ul className="space-y-2">
                          {pkg.logistics.map((item, j) => (
                            <li
                              key={j}
                              className={`flex gap-2 text-sm leading-relaxed ${
                                pkg.highlight
                                  ? "text-white/68"
                                  : "text-charcoal/62"
                              }`}
                            >
                              <span
                                className={`mt-1.5 w-1 h-1 rounded-full shrink-0 ${
                                  pkg.highlight ? "bg-primary-light" : "bg-primary"
                                }`}
                                aria-hidden="true"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3
                          className={`text-xs font-semibold uppercase tracking-wider mb-4 ${
                            pkg.highlight
                              ? "text-primary-light"
                              : "text-primary"
                          }`}
                        >
                          What&rsquo;s Included
                        </h3>
                        <ul className="space-y-2.5">
                          {pkg.included.map((item, j) => (
                            <li
                              key={j}
                              className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                                pkg.highlight
                                  ? "text-white/75"
                                  : "text-charcoal/68"
                              }`}
                            >
                              <svg
                                className={`w-4 h-4 mt-0.5 shrink-0 ${
                                  pkg.highlight
                                    ? "text-primary-light"
                                    : "text-primary"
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
                      </div>
                    </div>
                  </div>
                </article>
              </AnimateIn>
            ))}
          </div>
        </Container>
      </Section>

      {/* Virtual options */}
      <Section background="white">
        <Container narrow>
          <AnimateIn>
            <div className="text-center mb-10">
              <div className="text-[11px] font-bold uppercase tracking-widest text-primary mb-3">
                Remote Delivery
              </div>
              <h2 className="text-3xl font-bold text-charcoal mb-4">
                Virtual Options
              </h2>
            </div>
          </AnimateIn>
          <AnimateIn delay={80}>
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8">
              <p className="text-charcoal/70 leading-relaxed mb-5">
                Both workshop formats are available as live virtual sessions via
                Zoom. Virtual delivery is particularly effective for smaller
                teams, pilot groups, or schools outside our local service area.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Live facilitation via Zoom—not pre-recorded",
                  "Breakout rooms for scenario role-play practice",
                  "Digital resource pack delivered before the session",
                  "Same 60-min Zoom office-hours follow-up included",
                  "Recommended: stable internet + camera for participants",
                  "Available to schools anywhere in the U.S.",
                ].map((item, i) => (
                  <div key={i} className="flex gap-2.5 text-sm text-charcoal/68 leading-relaxed">
                    <svg
                      className="w-4 h-4 text-primary mt-0.5 shrink-0"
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
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>
        </Container>
      </Section>

      {/* Travel policy */}
      <Section background="light">
        <Container narrow>
          <AnimateIn>
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-charcoal mb-4">
                Travel Policy
              </h2>
            </div>
          </AnimateIn>
          <AnimateIn delay={80}>
            <div className="bg-white border border-slate-100 rounded-2xl p-8 text-sm text-charcoal/70 leading-relaxed space-y-4">
              <p>
                <strong className="text-charcoal font-semibold">
                  Within 60 minutes of Louisville, KY:
                </strong>{" "}
                No travel fee. We cover local travel costs within this area.
              </p>
              <p>
                <strong className="text-charcoal font-semibold">
                  Beyond 60 minutes (in-person):
                </strong>{" "}
                Travel, lodging, and mileage costs are added to the training
                fee. We&rsquo;ll provide a clear quote upfront before any
                commitment.
              </p>
              <p>
                <strong className="text-charcoal font-semibold">
                  Virtual (any distance):
                </strong>{" "}
                No travel fee. Virtual delivery is available to schools
                nationwide at the standard training rate.
              </p>
              <p className="text-charcoal/50 text-xs pt-2 border-t border-slate-100">
                All travel arrangements are confirmed in writing before the
                training date is finalized.
              </p>
            </div>
          </AnimateIn>
        </Container>
      </Section>

      {/* What this is / is not */}
      <Section background="white">
        <Container>
          <AnimateIn className="text-center mb-12">
            <h2 className="text-3xl font-bold text-charcoal mb-4">
              What This Training Is—And Isn&rsquo;t
            </h2>
            <p className="text-charcoal/62 text-lg max-w-2xl mx-auto leading-relaxed">
              We believe in transparency. Here&rsquo;s exactly how to think
              about this training.
            </p>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimateIn delay={80}>
              <div className="bg-green-50/60 border border-green-100 rounded-2xl p-7">
                <h3 className="font-bold text-charcoal text-lg mb-5 flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  This training IS
                </h3>
                <ul className="space-y-3.5">
                  {isItems.map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-charcoal/72 leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateIn>

            <AnimateIn delay={160}>
              <div className="bg-amber-50/60 border border-amber-100 rounded-2xl p-7">
                <h3 className="font-bold text-charcoal text-lg mb-5 flex items-center gap-2">
                  <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                  </svg>
                  This training is NOT
                </h3>
                <ul className="space-y-3.5">
                  {notItems.map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-charcoal/72 leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateIn>
          </div>
        </Container>
      </Section>

      <CTABand
        headline="Ready to schedule a workshop?"
        subtext="Book a discovery call first. We'll learn about your school's context and confirm which format fits best."
      />
    </>
  );
}
