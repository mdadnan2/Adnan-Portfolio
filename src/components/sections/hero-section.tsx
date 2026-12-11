import Link from "next/link";
import { ArrowRight, Check, Download, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { ResponsiveEmailLink } from "@/components/responsive-email-link";

const socials = [
  {
    label: "Email",
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}`,
    Icon: Mail,
    external: true,
  },
  { label: "LinkedIn", href: personalInfo.social.linkedin, Icon: Linkedin, external: true },
  { label: "GitHub", href: personalInfo.social.github, Icon: Github, external: true },
];

const focusAreas = ["Full-Stack", "Backend", "GenAI", "Cloud"];

function FocusTerminal() {
  return (
    <figure className="focus-terminal" aria-labelledby="focus-terminal-title">
      <div className="focus-terminal-bar">
        <div className="focus-terminal-dots" aria-hidden="true">
          <span className="focus-terminal-dot focus-terminal-dot-muted" />
          <span className="focus-terminal-dot focus-terminal-dot-mid" />
          <span className="focus-terminal-dot focus-terminal-dot-accent" />
        </div>
        <figcaption id="focus-terminal-title" className="font-mono text-base">
          adnan@portfolio
        </figcaption>
      </div>
      <div className="focus-terminal-body">
        <p className="focus-terminal-command">
          <span className="focus-terminal-prompt" aria-hidden="true">$</span>
          <span>Focus</span>
        </p>
        <ul aria-label="Areas of focus" className="focus-terminal-list">
          {focusAreas.map((area) => (
            <li key={area} className="focus-terminal-row">
              <span>{area}</span>
              <Check className="focus-terminal-check" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

export function HeroSection() {
  return (
    <section id="home" aria-labelledby="hero-title" className="hero-section">
      <div className="site-container pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-[68px] lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div className="min-w-0">
            <h1 id="hero-title" className="font-display text-balance text-[clamp(4rem,7.3vw,6.5rem)] leading-[0.9] tracking-[-0.035em] text-white">
              <span className="block">Mohammad</span>
              <span className="block text-brand-soft">Adnan.</span>
            </h1>
            <p className="hero-role-badge mt-2">Full-Stack Developer</p>
            <p className="mt-6 max-w-[36rem] text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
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

            <div className="mt-7 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:gap-3">
              <Link href="/#work" className="btn-hero-primary w-full justify-center sm:w-auto">
                Explore selected work
                <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              </Link>
              <a href={personalInfo.resumeUrl} download className="btn-hero-secondary w-full justify-center sm:w-auto">
                <Download className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                Resume
              </a>
            </div>

            <ul aria-label="Contact and social links" className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-1 sm:justify-start">
              {socials.map(({ label, href, Icon, external }) => (
                <li key={label}>
              {label === "Email" ? (
                <ResponsiveEmailLink
                  email={personalInfo.email}
                  desktopHref={href}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-brand-soft"
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  {label}
                </ResponsiveEmailLink>
              ) : (
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-brand-soft"
                >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    {label}
                    {external ? <span className="sr-only">(opens in a new tab)</span> : null}
                </a>
              )}
            </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <FocusTerminal />
          </div>
        </div>
      </div>
    </section>
  );
}
