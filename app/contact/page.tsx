import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Book a Discovery Call",
  description:
    "Book a discovery call or training inquiry with Classroom Behavior Systems. Serving Louisville, KY and surrounding areas. Virtual sessions available nationwide.",
};

const contactDetails = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: "Email",
    value: "info@alpengloweducation.com",
    href: "mailto:info@alpengloweducation.com",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
    label: "Phone",
    value: "(307) 223-5878",
    href: "tel:+13072235878",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: "Service Area",
    value: "Louisville, KY and surrounding areas · Virtual available nationwide",
    href: null,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "Response Time",
    value: "Typically within 1–2 business days",
    href: null,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-white pt-28 pb-14 sm:pt-36 sm:pb-16 border-b border-slate-100">
        <Container>
          <AnimateIn>
            <div className="text-[11px] font-bold uppercase tracking-widest text-primary mb-4">
              Get in Touch
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-charcoal mb-5 text-balance leading-tight">
              Book a Discovery Call
            </h1>
            <p className="text-lg text-charcoal/65 max-w-2xl leading-relaxed">
              A discovery call is a 20–30 minute conversation—no pressure, no
              pitch. We learn about your school&rsquo;s needs, answer your
              questions, and figure out whether our training is the right fit.
            </p>
          </AnimateIn>
        </Container>
      </section>

      <Section background="light">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            {/* Left: Scheduling placeholder + contact info */}
            <div className="lg:col-span-1 flex flex-col gap-6">
              {/* Scheduling */}
              <AnimateIn>
                <div className="bg-white border border-slate-100 rounded-2xl p-7">
                  <h2 className="font-bold text-charcoal text-lg mb-2">
                    Schedule Directly
                  </h2>
                  <p className="text-sm text-charcoal/62 leading-relaxed mb-5">
                    Prefer to self-schedule? Pick a time that works for you
                    using our online calendar—no back-and-forth needed.
                  </p>
                  <a
                    href="https://calendar.app.google/opFGeLpsXbdprXUJ7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    aria-label="Open scheduling calendar in a new tab"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                    Book a Discovery Call
                  </a>
                  <p className="text-xs text-center text-charcoal/40 mt-3">
                    Opens Google Calendar scheduling
                  </p>
                </div>
              </AnimateIn>

              {/* Contact details */}
              <AnimateIn delay={80}>
                <div className="bg-white border border-slate-100 rounded-2xl p-7">
                  <h2 className="font-bold text-charcoal text-lg mb-5">
                    Contact Info
                  </h2>
                  <ul className="flex flex-col gap-4">
                    {contactDetails.map((d) => (
                      <li key={d.label} className="flex gap-3.5 items-start">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          {d.icon}
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-charcoal/45 uppercase tracking-wider mb-0.5">
                            {d.label}
                          </div>
                          {d.href ? (
                            <a
                              href={d.href}
                              className="text-sm text-charcoal/75 hover:text-primary transition-colors"
                            >
                              {d.value}
                            </a>
                          ) : (
                            <p className="text-sm text-charcoal/75">
                              {d.value}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimateIn>

              {/* Pilot note */}
              <AnimateIn delay={160}>
                <div className="bg-primary/8 border border-primary/15 rounded-2xl p-5">
                  <div className="flex gap-3 items-start">
                    <svg
                      className="w-5 h-5 text-primary mt-0.5 shrink-0"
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
                    <p className="text-sm text-primary leading-relaxed">
                      <strong className="font-semibold">Pilot slots are limited.</strong>{" "}
                      We&rsquo;re accepting a small number of pilot school
                      partnerships. Reach out early to hold your preferred date.
                    </p>
                  </div>
                </div>
              </AnimateIn>
            </div>

            {/* Right: Contact form */}
            <div className="lg:col-span-2">
              <AnimateIn delay={100}>
                <div className="bg-white border border-slate-100 rounded-2xl p-8 sm:p-10">
                  <h2 className="font-bold text-charcoal text-xl mb-2">
                    Send an Inquiry
                  </h2>
                  <p className="text-sm text-charcoal/55 mb-8 leading-relaxed">
                    Prefer email? Fill this out and we&rsquo;ll get back to you
                    within 1–2 business days.{" "}
                    <span className="text-red-500">*</span> = required
                  </p>
                  <ContactForm />
                </div>
              </AnimateIn>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
