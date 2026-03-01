import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { AnimateIn } from "@/components/ui/AnimateIn";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the team behind Classroom Behavior Systems—veteran educators with Gen Ed and Special Ed experience who've built practical, dignity-centered training for real classrooms.",
};

const values = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    title: "Dignity First",
    description:
      "Every strategy we teach preserves the dignity of both the student and the teacher. We don't train punitive responses. We train calm, consistent systems.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Practical Over Perfect",
    description:
      "We build training for the world classrooms actually exist in—limited prep time, high caseloads, real students. If a strategy doesn't work in that context, it doesn't belong here.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
    title: "Evidence-Aligned",
    description:
      "Our strategies are grounded in applied behavior analysis, positive behavior supports, and instructional design for adult learners—not anecdote or trend-chasing.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "Safety as Non-Negotiable",
    description:
      "We take elopement, physical safety, and classroom security seriously. Our training doesn't shy away from difficult scenarios—it prepares teams for them.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
      </svg>
    ),
    title: "Honest Communication",
    description:
      "We don't oversell outcomes. We're clear about what a single workshop can and can't change—and we give you the tools to track what actually happens afterward.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    title: "Whole-Team Thinking",
    description:
      "Behavior doesn't stay in one classroom. We train for system-wide consistency—so that students get the same response whether they're with their homeroom teacher, a sub, or a para.",
  },
];

const founders = [
  {
    initials: "A",
    name: "Amy Campbell, M.S.",
    role: "Lead Trainer – Classroom Practice",
    bio: [
      "Amy's career has spanned general and special education classrooms across multiple grade levels and settings. She's been the teacher who didn't know what to say when a student flipped a desk—and the teacher who, years later, had the exact script for that moment.",
      "Her approach to training is deeply practical: she teaches from real scenarios because she's lived them. Amy designs training that honors the complexity of the classroom and equips teachers with tools they can actually use by the next morning.",
      "She holds licensure in both General and Special Education and has led professional development for classroom teams, special education departments, and building-level instructional coaches.",
    ],
    tags: ["General Education", "Special Education", "Elementary", "Middle School", "Classroom Management"],
  },
  {
    initials: "C",
    name: "Curt Davidson, Ph.D.",
    role: "Program Design & Facilitation",
    bio: [
      "Curt brings a research and instructional design lens to the facilitation side of Classroom Behavior Systems. His background spans university-level teaching, program development, and adult learning—with a focus on building training that actually transfers to the workplace.",
      "He's spent years studying why professional development doesn't stick, and designing experiences that do. His work with Classroom Behavior Systems applies those principles directly: structured practice, spaced application, and accountability built into the session itself.",
      "Curt holds advanced academic credentials in educational research and has taught at the college level across multiple institutions.",
    ],
    tags: ["Adult Learning", "Instructional Design", "Research", "Higher Education", "Program Development"],
  },
];

const principles = [
  {
    title: "Keep instruction moving.",
    description:
      "Every minute of disruption is a minute of lost learning. We train teachers to respond in ways that get students back on task quickly—without escalating the situation.",
  },
  {
    title: "Calm is contagious.",
    description:
      "The teacher's nervous system regulates the room. We teach specific language and body posture cues that model calm and invite de-escalation.",
  },
  {
    title: "Prevention first.",
    description:
      "Most behavior challenges are predictable. We train teachers to see them coming and structure routines that reduce the frequency before response is needed.",
  },
  {
    title: "Consistency is the intervention.",
    description:
      "Students test limits partly to see if limits exist. Whole-team consistency removes ambiguity and reduces testing behavior over time.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-white pt-28 pb-14 sm:pt-36 sm:pb-16 border-b border-slate-100">
        <Container>
          <AnimateIn>
            <div className="text-[11px] font-bold uppercase tracking-widest text-primary mb-4">
              Our Story
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-charcoal mb-5 text-balance leading-tight">
              About Classroom Behavior Systems
            </h1>
            <p className="text-lg text-charcoal/65 max-w-2xl leading-relaxed">
              We started this because the training most teachers receive
              doesn&rsquo;t match the classrooms they walk into. We&rsquo;re
              here to change that.
            </p>
          </AnimateIn>
        </Container>
      </section>

      {/* Origin / mission */}
      <Section background="light">
        <Container narrow>
          <AnimateIn>
            <div className="prose prose-lg max-w-none text-charcoal/72 leading-relaxed space-y-5">
              <p>
                Classroom Behavior Systems was founded by two educators who kept
                seeing the same gap: teachers who cared deeply about their
                students, but didn&rsquo;t have the specific tools to handle the
                moments that matter most—when a student walks out, shuts down,
                or explodes.
              </p>
              <p>
                Most professional development addresses behavior as a concept.
                We train it as a skill. That means role-play, scripts, and
                repetition—not just slides and discussion. It means building
                muscle memory before the situation is live.
              </p>
              <p>
                We work with elementary, middle, and high schools across general
                and special education settings. We focus on four behavior
                patterns—task avoidance, refusal/defiance, attention-seeking
                disruption, and elopement—because those are the patterns that
                consume the most instructional time and exhaust the most
                teachers.
              </p>
              <p>
                We&rsquo;re based in Louisville, KY and serve schools within a
                the greater Louisville area in person. We also offer full virtual delivery
                for schools anywhere in the U.S.
              </p>
            </div>
          </AnimateIn>
        </Container>
      </Section>

      {/* Values */}
      <Section background="white">
        <Container>
          <AnimateIn className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-4">
              Our Values
            </h2>
            <p className="text-charcoal/62 text-lg max-w-2xl mx-auto leading-relaxed">
              These aren&rsquo;t decorative. They shape every decision we make
              about what to teach and how to teach it.
            </p>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <AnimateIn key={v.title} delay={i * 70}>
                <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col gap-4 h-full hover:shadow-lg hover:-translate-y-0.5 hover:border-primary/20 transition-all duration-300">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {v.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal text-base mb-1.5">
                      {v.title}
                    </h3>
                    <p className="text-sm text-charcoal/62 leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </Container>
      </Section>

      {/* Guiding principles */}
      <Section background="light">
        <Container narrow>
          <AnimateIn className="text-center mb-12">
            <h2 className="text-3xl font-bold text-charcoal mb-4">
              Guiding Principles
            </h2>
            <p className="text-charcoal/62 text-lg max-w-xl mx-auto leading-relaxed">
              Four ideas that run through everything we teach.
            </p>
          </AnimateIn>
          <div className="flex flex-col gap-5">
            {principles.map((p, i) => (
              <AnimateIn key={p.title} delay={i * 80}>
                <div className="bg-white border border-slate-100 rounded-2xl p-7 flex gap-6 items-start">
                  <div
                    className="text-2xl font-bold text-primary/20 tabular-nums shrink-0 pt-0.5"
                    aria-hidden="true"
                  >
                    0{i + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-charcoal text-lg mb-1.5">
                      {p.title}
                    </h3>
                    <p className="text-sm text-charcoal/62 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </Container>
      </Section>

      {/* Team bios */}
      <Section background="white">
        <Container>
          <AnimateIn className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-4">
              The Team
            </h2>
          </AnimateIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {founders.map((f, i) => (
              <AnimateIn key={f.name} delay={i * 100}>
                <article
                  className="bg-white border border-slate-100 rounded-2xl p-8 flex flex-col gap-6 h-full hover:shadow-lg hover:-translate-y-0.5 hover:border-primary/20 transition-all duration-300"
                  aria-label={`${f.name} full bio`}
                >
                  {/* Avatar + header */}
                  <div className="flex items-center gap-4">
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white text-2xl font-bold shrink-0"
                      aria-label={`${f.name} avatar placeholder – replace with photo`}
                    >
                      {f.initials}
                    </div>
                    <div>
                      <div className="font-bold text-charcoal text-xl leading-tight">
                        {f.name}
                      </div>
                      <div className="text-sm text-primary font-medium mt-0.5">
                        {f.role}
                      </div>
                    </div>
                  </div>

                  {/* Bio paragraphs */}
                  <div className="flex flex-col gap-4 flex-1">
                    {f.bio.map((para, j) => (
                      <p
                        key={j}
                        className="text-sm text-charcoal/65 leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {f.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium bg-primary/8 text-primary px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </AnimateIn>
            ))}
          </div>
        </Container>
      </Section>

      <CTABand
        headline="Want to learn more before booking?"
        subtext="A discovery call is a no-pressure conversation. We'll listen first."
        secondaryLabel="See Training Options"
        secondaryHref="/services"
      />
    </>
  );
}
