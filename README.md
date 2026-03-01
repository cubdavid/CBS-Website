# Classroom Behavior Systems — Website

Marketing website for **Classroom Behavior Systems**, built with Next.js 16, Tailwind CSS v4, and TypeScript. Deploy-ready for Vercel.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
classroom-behavior-systems/
├── app/
│   ├── layout.tsx           ← Root layout (fonts, metadata, Header/Footer)
│   ├── globals.css          ← Tailwind v4 theme (colors, fonts, animations)
│   ├── page.tsx             ← Home page
│   ├── about/page.tsx       ← About page
│   ├── services/page.tsx    ← Services / Training Options page
│   ├── results/page.tsx     ← Results & Measurement page
│   ├── contact/page.tsx     ← Contact / Book a Call page
│   ├── api/contact/route.ts ← Form handler (logs to console; swap for email)
│   ├── sitemap.ts           ← Auto-generates /sitemap.xml
│   └── robots.ts            ← Auto-generates /robots.txt
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx       ← Sticky header + mobile menu
│   │   └── Footer.tsx       ← Footer with links, disclaimer
│   ├── ui/
│   │   ├── Logo.tsx         ← SVG logo mark (swap instructions below)
│   │   ├── Button.tsx       ← primary/secondary/outline/ghost variants
│   │   ├── Container.tsx    ← Max-width wrapper
│   │   ├── Section.tsx      ← Section wrapper (white/light/charcoal bg)
│   │   ├── CTABand.tsx      ← Full-width call-to-action band
│   │   └── AnimateIn.tsx    ← Scroll-triggered fade+slide wrapper
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── WhoWeHelp.tsx
│   │   ├── WhatWeTrain.tsx
│   │   ├── TrainingOptions.tsx
│   │   ├── WhatMakesDifferent.tsx
│   │   ├── Measurement.tsx
│   │   └── AboutPreview.tsx
│   └── contact/
│       └── ContactForm.tsx  ← Client form with validation + honeypot
│
└── public/
    └── brand/
        └── logo.svg         ← Standalone SVG logo for print/external use
```

---

## Customization Guide

### Swap the Logo

**Option A — Edit the SVG mark directly:**
Open `components/ui/Logo.tsx` and replace the `<svg>` element with your own.

**Option B — Use a real image file:**
1. Add your logo to `public/brand/logo.png`
2. In `Header.tsx` and `Footer.tsx`, replace `<LogoMark />` with:
   ```tsx
   import Image from "next/image";
   <Image src="/brand/logo.png" alt="Classroom Behavior Systems" width={40} height={40} />
   ```

### Edit Page Copy

| Content | File |
|---|---|
| Hero headline & subheadline | `components/home/Hero.tsx` |
| Who We Help cards | `components/home/WhoWeHelp.tsx` → `groups` array |
| Behavior training cards | `components/home/WhatWeTrain.tsx` → `behaviors` array |
| Training packages | `components/home/TrainingOptions.tsx` → `packages` array |
| What Makes Different | `components/home/WhatMakesDifferent.tsx` → `differentiators` array |
| Founder bios (preview) | `components/home/AboutPreview.tsx` → `founders` array |
| Full founder bios | `app/about/page.tsx` → `founders` array |
| Services page packages | `app/services/page.tsx` → `packages` array |
| Contact email | `components/layout/Footer.tsx` and `app/contact/page.tsx` |

### Change Brand Colors

In `app/globals.css` under `@theme`:

```css
@theme {
  --color-primary: #6495ED;   /* Cornflower blue — change here */
  --color-charcoal: #36454F;  /* Charcoal — change here */
}
```

All Tailwind utility classes (`text-primary`, `bg-charcoal`, etc.) update automatically.

### Add Founder Photos

The avatar circles show initials. To replace with real photos:

1. Add `public/brand/amy.jpg` and `public/brand/curt.jpg`
2. In `AboutPreview.tsx` and `app/about/page.tsx`, replace the `<div>` avatar with:
   ```tsx
   import Image from "next/image";
   <Image src="/brand/amy.jpg" alt="Amy" width={64} height={64} className="rounded-full object-cover w-16 h-16" />
   ```

### Add Calendly Scheduling

In `app/contact/page.tsx`, find the Calendly placeholder `<a>` and update the `href`:

```tsx
<a href="https://calendly.com/YOUR_LINK" target="_blank" rel="noopener noreferrer">
  Schedule a Call
</a>
```

For an inline embed, use the Calendly React package or their inline widget script.

### Connect Email Notifications

`app/api/contact/route.ts` logs submissions to the server console. Replace the log block with a real email service:

```ts
// Example: Resend (https://resend.com – free tier available)
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);
await resend.emails.send({
  from: "website@classroombehaviorsystems.com",
  to: "you@classroombehaviorsystems.com",
  subject: `New inquiry – ${body.name} (${body.school})`,
  text: JSON.stringify(body, null, 2),
});
```

---

## Environment Variables

Create `.env.local` in the project root:

```env
# Public URL for Open Graph tags, sitemap, and robots (no trailing slash)
NEXT_PUBLIC_SITE_URL=https://classroombehaviorsystems.com

# Email service key (add when ready)
# RESEND_API_KEY=re_...
```

---

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Or connect the GitHub repo to [vercel.com](https://vercel.com) for automatic deployments on push.

Set `NEXT_PUBLIC_SITE_URL` in Vercel → Project → Settings → Environment Variables.

---

## Build Locally

```bash
npm run build    # TypeScript check + production build
npm run start    # Preview production build at localhost:3000
npm run lint     # Run ESLint
```

---

## Analytics

A placeholder comment is in `app/layout.tsx`. Uncomment and configure for:
- **Plausible** (privacy-first, no cookies): `<Script defer data-domain="..." src="https://plausible.io/js/script.js" />`
- **Fathom**: similar script approach
- **Google Analytics**: use `@next/third-parties`

---

## Notes

- No external paid services required to run locally or on Vercel
- Form submissions print to server logs by default — safe for development, easy to extend
- Accessibility: semantic HTML, ARIA roles/labels, keyboard focus rings, skip-to-content link
- Dark mode: intentionally not implemented (light-only brand)
