import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const socials = [
  { label: "Email", href: `mailto:${personalInfo.email}`, Icon: Mail },
  { label: "LinkedIn", href: personalInfo.social.linkedin, Icon: Linkedin, external: true },
  { label: "GitHub", href: personalInfo.social.github, Icon: Github, external: true },
];

function SystemsDiagram() {
  return (
    <figure className="systems-figure" aria-labelledby="systems-caption">
      <figcaption id="systems-caption" className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
        <span className="text-sm font-semibold text-white">Engineering across the stack</span>
        <span className="font-mono text-xs text-zinc-500">Selected tools</span>
      </figcaption>
      <svg viewBox="0 0 640 430" role="img" aria-labelledby="systems-title systems-description" className="block h-auto w-full">
        <title id="systems-title">Technologies across Mohammad Adnan’s projects</title>
        <desc id="systems-description">Product interfaces, backend services, and data systems connected as three layers of full-stack engineering work.</desc>
        <path d="M320 116V158M320 258V300" stroke="rgb(var(--accent))" strokeWidth="1.5" />
        <path d="M314 150l6 8 6-8M314 292l6 8 6-8" fill="none" stroke="rgb(var(--accent))" strokeWidth="1.5" />
        <rect x="64" y="34" width="512" height="82" rx="6" fill="rgb(var(--surface))" stroke="rgb(var(--line))" />
        <rect x="64" y="176" width="512" height="82" rx="6" fill="rgb(var(--surface))" stroke="rgb(var(--line))" />
        <rect x="64" y="318" width="512" height="82" rx="6" fill="rgb(var(--surface))" stroke="rgb(var(--line))" />
        <circle cx="94" cy="75" r="6" fill="rgb(var(--accent))" />
        <circle cx="94" cy="217" r="6" fill="rgb(var(--accent))" />
        <circle cx="94" cy="359" r="6" fill="rgb(var(--accent))" />
        <text x="116" y="69" className="diagram-label">Product interfaces</text>
        <text x="116" y="92" className="diagram-tools">React · Next.js · TypeScript</text>
        <text x="116" y="211" className="diagram-label">Backend services</text>
        <text x="116" y="234" className="diagram-tools">Node.js · NestJS · FastAPI</text>
        <text x="116" y="353" className="diagram-label">Data systems</text>
        <text x="116" y="376" className="diagram-tools">PostgreSQL · MongoDB · pgvector</text>
        <text x="540" y="75" textAnchor="end" className="diagram-index">01</text>
        <text x="540" y="217" textAnchor="end" className="diagram-index">02</text>
        <text x="540" y="359" textAnchor="end" className="diagram-index">03</text>
      </svg>
    </figure>
  );
}

export function HeroSection() {
  return (
    <section id="home" aria-labelledby="hero-title" className="hero-section">
      <div className="container-hero py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div className="min-w-0">
            <h1 id="hero-title" className="font-display text-balance text-[clamp(4rem,7.3vw,6.5rem)] leading-[0.9] tracking-[-0.035em] text-white">
              <span className="block">Mohammad</span>
              <span className="block text-brand-soft">Adnan.</span>
            </h1>
            <p className="mt-6 text-lg font-medium text-zinc-200 sm:text-xl">Full-Stack Developer</p>
            <p className="mt-3 max-w-[36rem] text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
              {personalInfo.tagline}
            </p>

            <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-sm">
              <div>
                <dt className="text-zinc-500">Experience</dt>
                <dd className="mt-1 font-medium text-white">3+ years in engineering</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Based in</dt>
                <dd className="mt-1 font-medium text-white">{personalInfo.location}</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/#work" className="btn-hero-primary">
                Explore selected work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={personalInfo.resumeUrl} download className="btn-hero-secondary">
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            </div>

            <ul aria-label="Contact and social links" className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
              {socials.map(({ label, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-brand-soft"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                    {external ? <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                    {external ? <span className="sr-only">(opens in a new tab)</span> : null}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <SystemsDiagram />
          </div>
        </div>
        <Link href="/#work" className="mt-10 hidden w-fit items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-brand-soft lg:inline-flex">
          Scroll to selected work <ArrowRight className="h-4 w-4 rotate-90" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
