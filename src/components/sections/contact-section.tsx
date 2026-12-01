import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";

const socials = [
  {
    label: "LinkedIn",
    href: personalInfo.social.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: personalInfo.social.github,
    icon: Github,
  },
  {
    label: "Email",
    href: `mailto:${personalInfo.email}`,
    icon: Mail,
  },
];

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
              <p className="eyebrow">Get in touch</p>
              <h2 id="contact-title" className="heading-lg mx-auto mt-3 max-w-2xl text-balance">
                Let&apos;s Build Something
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-zinc-300">
                Interested in collaborating or hiring? Let&apos;s connect. Open to
                full-time and contract roles across full-stack, backend, and AI
                engineering — the fastest way to reach me is email.
              </p>

              <a
                href={`mailto:${personalInfo.email}`}
                className="mt-8 inline-block break-all text-2xl font-semibold tracking-tight text-white transition-colors hover:text-brand-soft sm:text-3xl md:text-4xl"
              >
                {personalInfo.email}
              </a>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="btn-primary w-full sm:w-auto"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send an Email
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="btn-secondary w-full sm:w-auto"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </div>

              <ul className="mt-8 flex flex-wrap items-center justify-center gap-3">
                {socials.map((social) => {
                  const Icon = social.icon;
                  const isEmail = social.label === "Email";
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target={isEmail ? undefined : "_blank"}
                        rel={isEmail ? undefined : "noreferrer"}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-4 text-sm font-medium text-zinc-300 transition-colors hover:border-brand/50 hover:text-white"
                      >
                        <Icon className="h-4 w-4 text-brand" aria-hidden="true" />
                        {social.label}
                        {!isEmail && (
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-zinc-400"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                {personalInfo.location} · Remote friendly · Usually replies within 24h
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
