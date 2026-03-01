import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://classroombehaviorsystems.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Classroom Behavior Systems | Structure, Safety & Support for Every Learner",
    template: "%s | Classroom Behavior Systems",
  },
  description:
    "Hands-on, scenario-based behavior training that equips teachers to prevent and respond to task refusal, defiance, attention-seeking behaviors, and elopement. Serving Louisville, KY and surrounding areas.",
  keywords: [
    "classroom behavior management",
    "teacher training Louisville KY",
    "school professional development",
    "behavior intervention training",
    "special education teacher support",
    "task refusal strategies",
    "elopement prevention training",
  ],
  authors: [{ name: "Classroom Behavior Systems" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Classroom Behavior Systems",
    title:
      "Classroom Behavior Systems | Structure, Safety & Support for Every Learner",
    description:
      "Practical, scenario-based behavior training for teachers. Serving Louisville, KY and surrounding areas, plus virtual.",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "Classroom Behavior Systems – Structure, safety, and support for every learner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Classroom Behavior Systems | Structure, Safety & Support",
    description:
      "Practical, scenario-based behavior training for teachers. Serving Louisville, KY and surrounding areas.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-white text-charcoal">
        {/* Skip-to-content for keyboard/screen-reader users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* Analytics placeholder – replace with your provider (Plausible, Fathom, GA4, etc.) */}
        {/* <Script defer data-domain="classroombehaviorsystems.com" src="https://plausible.io/js/script.js" /> */}

        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
