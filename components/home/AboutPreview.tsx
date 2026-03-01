import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { AnimateIn } from "@/components/ui/AnimateIn";

const founders = [
  {
    initials: "A",
    name: "Amy Campbell, M.S.",
    role: "Lead Trainer – Classroom Practice",
    bio: "A veteran educator with experience in both general and special education classrooms across elementary and middle school settings, Amy brings the kind of knowledge that only comes from years of working with real students. Her training integrates practical classroom management, behavior support planning, and the concrete, in-the-moment guidance that experienced teachers wish they'd had earlier in their careers.",
    tags: ["Gen Ed", "Special Education", "Elementary & Middle"],
  },
  {
    initials: "C",
    name: "Curt Davidson, Ph.D.",
    role: "Program Design & Facilitation",
    bio: "Curt brings university-level teaching, instructional design, and educational research experience to the facilitation side of Classroom Behavior Systems. His background in adult learning and program development ensures every session is structured for transfer—not just awareness—so teachers leave with strategies they'll actually apply when it matters.",
    tags: ["Adult Learning", "Program Design", "Research-Informed"],
  },
];

export function AboutPreview() {
  return (
    <Section background="light" id="about-preview" aria-label="Meet the team">
      <Container>
        <AnimateIn className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-4">
            Meet the Team
          </h2>
          <p className="text-charcoal/65 text-lg max-w-2xl mx-auto leading-relaxed">
            Practitioners first. We&rsquo;ve been in the classroom. We know
            what it actually feels like when a student walks out.
          </p>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-12">
          {founders.map((f, i) => (
            <AnimateIn key={f.name} delay={i * 110}>
              <article
                className="bg-white rounded-2xl border border-slate-100 p-8 flex flex-col gap-5 h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20"
                aria-label={`${f.name} bio`}
              >
                {/* Avatar + name */}
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white text-2xl font-bold shrink-0 select-none"
                    aria-label={`${f.name} avatar placeholder`}
                  >
                    {f.initials}
                  </div>
                  <div>
                    <div className="font-bold text-charcoal text-lg leading-tight">
                      {f.name}
                    </div>
                    <div className="text-sm text-primary font-medium mt-0.5">
                      {f.role}
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-sm text-charcoal/62 leading-relaxed flex-1">
                  {f.bio}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto" aria-label="Areas of expertise">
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

        <AnimateIn direction="fade" className="text-center">
          <Button href="/about" variant="outline">
            Learn More About Our Approach
          </Button>
        </AnimateIn>
      </Container>
    </Section>
  );
}
