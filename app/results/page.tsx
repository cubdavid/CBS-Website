import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { CTABand } from "@/components/ui/CTABand";
import { AnimateIn } from "@/components/ui/AnimateIn";

export const metadata: Metadata = {
  title: "Results & Measurement",
  description:
    "Our evaluation approach: pre/post surveys, optional 30-day admin check-ins, and transparent outcome reporting. We measure what we can and say so clearly.",
};

const evalSteps = [
  {
    step: "1",
    title: "Pre-Training Survey",
    description:
      "Administered digitally 1–5 days before the workshop. Collects baseline teacher confidence across the four behavior categories, current strategy use, and self-reported frequency of behavior challenges.",
    timing: "1–5 days before training",
  },
  {
    step: "2",
    title: "Post-Training Survey",
    description:
      "Administered immediately at the end of the workshop session. Captures confidence shift, session satisfaction, and implementation intention. Takes 3–5 minutes.",
    timing: "End of training day",
  },
  {
    step: "3",
    title: "30-Day Admin Check-In (Optional)",
    description:
      "A 30-minute Zoom call with the designated administrator or PD coordinator. Discusses teacher implementation, observed changes, and any follow-up needs. Included in all packages.",
    timing: "30 days post-training",
  },
  {
    step: "4",
    title: "Outcome Summary Report",
    description:
      "A written summary provided within 2 weeks of the 30-day check-in that compiles survey data, admin feedback, and observed trends. Designed to be shared with leadership.",
    timing: "Within 2 weeks of check-in",
  },
];

const reportItems = [
  "Pre/post confidence scores across all four behavior categories",
  "Aggregate session satisfaction and session usefulness ratings",
  "Top 3 strategies participants reported intending to implement",
  "Administrator observations from the 30-day check-in conversation",
  "Any reported changes in referral rates, removal rates, or disruption frequency",
  "Notes on implementation fidelity and team-wide consistency",
  "Recommended next steps or follow-up training areas",
];

const metricsTracked = [
  {
    metric: "Teacher Confidence",
    method: "Pre/post self-report Likert scale survey",
    notes: "Administered same day; reliable and immediate",
  },
  {
    metric: "Strategy Implementation",
    method: "30-day self-report + admin observation",
    notes: "Subject to recall bias; triangulated with admin input",
  },
  {
    metric: "Classroom Removals",
    method: "School discipline data (where available)",
    notes: "We request, not require; confounded by many variables",
  },
  {
    metric: "Disruption Minutes",
    method: "Existing behavior logs (where schools track this)",
    notes: "Highly variable; useful as a trend indicator only",
  },
  {
    metric: "Admin Feedback Trends",
    method: "Structured check-in conversation",
    notes: "Qualitative; documented and included in report",
  },
];

export default function ResultsPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-white pt-28 pb-14 sm:pt-36 sm:pb-16 border-b border-slate-100">
        <Container>
          <AnimateIn>
            <div className="text-[11px] font-bold uppercase tracking-widest text-primary mb-4">
              Evaluation & Outcomes
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-charcoal mb-5 text-balance leading-tight">
              Results & Measurement
            </h1>
            <p className="text-lg text-charcoal/65 max-w-2xl leading-relaxed">
              We don&rsquo;t just deliver training and disappear. We measure
              what we can, report it honestly, and tell you clearly where the
              limits of that measurement are.
            </p>
          </AnimateIn>
        </Container>
      </section>

      {/* Evaluation approach */}
      <Section background="light">
        <Container>
          <AnimateIn className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-4">
              Our Evaluation Approach
            </h2>
            <p className="text-charcoal/65 text-lg max-w-2xl mx-auto leading-relaxed">
              A four-step process built around data you can actually use with
              your leadership team.
            </p>
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {evalSteps.map((s, i) => (
              <AnimateIn key={s.step} delay={i * 90}>
                <div className="bg-white border border-slate-100 rounded-2xl p-7 flex flex-col gap-4 h-full hover:shadow-md hover:border-primary/20 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white text-sm font-bold shrink-0">
                      {s.step}
                    </div>
                    <span className="text-xs text-charcoal/42 font-medium bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                      {s.timing}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-charcoal text-base mb-2">
                      {s.title}
                    </h3>
                    <p className="text-sm text-charcoal/62 leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </Container>
      </Section>

      {/* Metrics table */}
      <Section background="white">
        <Container>
          <AnimateIn className="text-center mb-12">
            <h2 className="text-3xl font-bold text-charcoal mb-4">
              Metrics We Track
            </h2>
            <p className="text-charcoal/62 text-lg max-w-2xl mx-auto leading-relaxed">
              With honest notes on how each is collected and what it can and
              can&rsquo;t tell us.
            </p>
          </AnimateIn>
          <AnimateIn delay={80}>
            <div className="overflow-x-auto rounded-2xl border border-slate-100 shadow-sm">
              <table className="w-full text-sm" aria-label="Measurement metrics table">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="text-left px-6 py-4 text-xs font-semibold text-charcoal/55 uppercase tracking-wider">
                      Metric
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-charcoal/55 uppercase tracking-wider">
                      Collection Method
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-charcoal/55 uppercase tracking-wider">
                      Honest Notes
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {metricsTracked.map((m, i) => (
                    <tr
                      key={m.metric}
                      className={`border-b border-slate-50 ${i % 2 === 0 ? "bg-white" : "bg-slate-50/40"}`}
                    >
                      <td className="px-6 py-4 font-semibold text-charcoal align-top">
                        {m.metric}
                      </td>
                      <td className="px-6 py-4 text-charcoal/68 align-top leading-relaxed">
                        {m.method}
                      </td>
                      <td className="px-6 py-4 text-charcoal/52 italic align-top leading-relaxed">
                        {m.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimateIn>
        </Container>
      </Section>

      {/* Sample report */}
      <Section background="light">
        <Container narrow>
          <AnimateIn className="text-center mb-10">
            <h2 className="text-3xl font-bold text-charcoal mb-4">
              What You&rsquo;ll Receive
            </h2>
            <p className="text-charcoal/62 text-lg max-w-xl mx-auto leading-relaxed">
              A sample summary of the outcome report delivered after the 30-day
              check-in.
            </p>
          </AnimateIn>

          {/* Simulated report card */}
          <AnimateIn delay={100}>
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              {/* Report header */}
              <div className="bg-charcoal text-white px-8 py-6">
                <div className="text-xs font-bold uppercase tracking-widest text-primary-light mb-1">
                  Sample Document
                </div>
                <div className="font-bold text-xl">
                  Training Outcome Summary
                </div>
                <div className="text-white/55 text-sm mt-1">
                  Classroom Behavior Systems — [School Name] — [Training Date]
                </div>
              </div>

              {/* Report body */}
              <div className="px-8 py-7">
                <div className="text-xs font-semibold text-charcoal/45 uppercase tracking-wider mb-5">
                  Report includes:
                </div>
                <ul className="space-y-3" aria-label="Report contents">
                  {reportItems.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm text-charcoal/72 leading-relaxed"
                    >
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
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-6 border-t border-slate-100">
                  <p className="text-xs text-charcoal/48 leading-relaxed italic">
                    Report is delivered as a PDF document within 2 weeks of the
                    30-day administrator check-in. Data presented in aggregate;
                    no individual teacher data is shared without consent.
                  </p>
                </div>
              </div>
            </div>
          </AnimateIn>
        </Container>
      </Section>

      {/* Honest caveats */}
      <Section background="charcoal">
        <Container narrow>
          <AnimateIn>
            <div className="text-[11px] font-bold uppercase tracking-widest text-primary-light mb-4">
              A Word on Limits
            </div>
            <h2 className="text-3xl font-bold text-white mb-6 text-balance">
              What We Won&rsquo;t Claim
            </h2>
            <div className="space-y-5 text-white/68 leading-relaxed">
              <p>
                A single professional development day can shift awareness,
                build confidence, and give teachers specific tools. It cannot
                restructure a school&rsquo;s culture, replace a behavior
                intervention plan, or guarantee that any individual student will
                change their behavior.
              </p>
              <p>
                Behavior change is systemic. It requires consistent adult
                behavior across the entire building, over time, with follow-up
                support. We&rsquo;re one piece of that.
              </p>
              <p>
                We measure what we can measure, report it honestly, and avoid
                attribution claims we can&rsquo;t substantiate. If your school
                sees fewer referrals after our training, that&rsquo;s great—but
                we&rsquo;ll name the many variables that contribute to that
                outcome rather than taking sole credit.
              </p>
            </div>
          </AnimateIn>
        </Container>
      </Section>

      <CTABand
        headline="Ready to add measurement to your next PD day?"
        subtext="All our training packages include evaluation. Book a call to learn how it works."
      />
    </>
  );
}
