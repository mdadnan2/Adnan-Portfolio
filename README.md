# Mohammad Adnan — Full-Stack Developer Portfolio

A premium, mobile-first portfolio for Mohammad Adnan, a Full-Stack Developer focused on backend architecture, AI integration, and cloud deployment.

Built with Next.js (App Router), React, TypeScript, and Tailwind CSS. Dark charcoal palette, a single orange accent, accessible semantics, and SEO metadata throughout.

## Highlights

- Sticky, responsive navigation with an accessible mobile menu
- Hero with skill chips, resume download, and a code-themed stack summary
- Engineering capabilities across backend, full-stack, AI/GenAI, and cloud
- Three featured case studies plus two supporting projects
- Dedicated static case-study pages for all five projects
- Experience timeline, engineering approach, about, and contact sections
- Scroll reveals and hover states that respect `prefers-reduced-motion`
- Dynamic Open Graph images generated with `next/og`
- JSON-LD Person, WebSite, and CreativeWork structured data
- Sitemap, robots, canonical URLs, and per-page metadata

## Tech Stack

- Next.js 15 (App Router, static generation)
- React 18
- TypeScript
- Tailwind CSS 3
- Lucide React icons
- `next/og` for dynamic social images

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts

```bash
npm run dev        # Start the development server
npm run build      # Production build
npm start          # Start the production server
npm run lint       # Run ESLint
npm run type-check # Run the TypeScript compiler
```

## Project Structure

```text
src/
  app/
    page.tsx                  # Home page
    layout.tsx                # Fonts, metadata, JSON-LD, skip link
    work/[slug]/page.tsx      # Case study pages
    work/[slug]/opengraph-image.tsx
    opengraph-image.tsx
    sitemap.ts
    robots.ts
  components/
    sections/                 # Page sections
    case-study/               # Case study building blocks
    reveal.tsx                # Reduced-motion-aware scroll reveal
    section-heading.tsx
  data/
    portfolio.ts              # All site content and project data
public/
  Mohammad_Adnan.pdf          # Resume
  projects/                   # Project illustrations
```

## Content

All copy, project details, links, and skills live in `src/data/portfolio.ts`. Update that file to change the site content. Replace `public/Mohammad_Adnan.pdf` to update the resume.

## Deployment

The project is ready for Vercel. Import the repository, keep the default Next.js settings, and deploy. Update the `siteUrl` values in `src/app/layout.tsx`, `src/app/sitemap.ts`, and the case-study metadata if the production domain changes.

## Accessibility & SEO

- One `<h1>` per page and labelled sections
- Skip-to-content link and visible focus styles
- 44px minimum touch targets
- Descriptive image alt text and figure captions
- Reduced-motion support
- Per-page titles, descriptions, canonical URLs, and Open Graph images
- Static case-study routes included in the sitemap
