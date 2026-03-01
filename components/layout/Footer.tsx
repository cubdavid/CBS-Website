import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/results", label: "Results" },
  { href: "/contact", label: "Book a Call" },
];

export function Footer() {
  return (
    <footer
      className="bg-slate-50 border-t border-slate-100"
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-3 mb-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Classroom Behavior Systems homepage"
            >
              <LogoMark className="h-9 w-9 shrink-0" />
              <div className="leading-tight">
                <div className="text-charcoal font-bold text-sm">
                  Classroom Behavior
                </div>
                <div className="text-primary font-semibold text-[11px] tracking-[0.12em] uppercase">
                  Systems
                </div>
              </div>
            </Link>
            <p className="text-sm text-charcoal/60 leading-relaxed max-w-xs">
              Structure, safety, and support for every learner.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold text-charcoal/45 uppercase tracking-wider mb-4">
              Navigate
            </h3>
            <nav className="flex flex-col gap-2.5" aria-label="Footer navigation">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm text-charcoal/65 hover:text-primary transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Service Area */}
          <div>
            <h3 className="text-xs font-semibold text-charcoal/45 uppercase tracking-wider mb-4">
              Service Area
            </h3>
            <div className="text-sm text-charcoal/65 space-y-2 leading-relaxed">
              <p>Louisville, KY and surrounding areas</p>
              <p>Virtual sessions available nationwide</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold text-charcoal/45 uppercase tracking-wider mb-4">
              Contact
            </h3>
            <div className="text-sm text-charcoal/65 space-y-2 leading-relaxed">
              <a
                href="tel:+13072235878"
                className="hover:text-primary transition-colors block"
              >
                (307) 223-5878
              </a>
              <a
                href="mailto:info@alpengloweducation.com"
                className="hover:text-primary transition-colors block"
              >
                info@alpengloweducation.com
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-primary font-medium hover:underline mt-2"
              >
                Book a Discovery Call
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Divider, disclaimer, copyright */}
        <div className="border-t border-slate-200 pt-8 space-y-3">
          <p className="text-xs text-charcoal/50 leading-relaxed max-w-3xl">
            <strong className="font-semibold text-charcoal/60">
              Disclaimer:
            </strong>{" "}
            We don&rsquo;t promise a one-size-fits-all fix. We provide practical
            strategies and systems that support teachers and learning. Behavior
            change requires sustained system support beyond a single workshop.
          </p>
          <p className="text-xs text-charcoal/38">
            &copy; 2025 Classroom Behavior Systems. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
