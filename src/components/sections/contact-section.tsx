import { ArrowUpRight, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-white/10 py-16 sm:py-20 lg:py-24">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-16">
        <div>
          <h2 id="contact-title" className="font-display text-balance text-4xl leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
            Have a thoughtful problem to solve?
          </h2>
          <p className="mt-5 max-w-[60ch] text-base leading-7 text-zinc-300">
            I&apos;m open to full-time and contract opportunities. Email is the best way to discuss a role, project, or collaboration.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
          <a href={`mailto:${personalInfo.email}`} className="group inline-flex min-h-[48px] items-center justify-between gap-8 border-b border-white/25 py-3 text-sm font-semibold text-white transition-colors hover:border-brand hover:text-brand-soft">
            <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4" aria-hidden="true" />Start a conversation</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
          <a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-brand-soft">
            Connect on LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
