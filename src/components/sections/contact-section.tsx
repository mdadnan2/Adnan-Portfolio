import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-pad border-t border-white/[0.06]"
    >
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-card/70 px-6 py-12 text-center sm:px-10 md:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,92,255,0.12),transparent_60%)]"
            />
            <div className="relative">
              <p className="eyebrow">Contact</p>
              <h2 id="contact-title" className="heading-lg mx-auto mt-3 max-w-2xl text-balance">
                Let&apos;s Build Something
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-zinc-300">
                I&apos;m open to full-time and contract opportunities. Email is the
                best way to discuss a role, project, or collaboration.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="btn-primary w-full sm:w-auto"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send an Email
                </a>
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary w-full sm:w-auto"
                >
                  Connect on LinkedIn
                  <span className="sr-only">(opens in a new tab)</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub profile
                <span className="sr-only">(opens in a new tab)</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                {personalInfo.location} · Remote friendly
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
