import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-white/10 py-12 sm:py-14 lg:py-16">
      <div className="site-container grid gap-y-6 md:grid-cols-[minmax(0,1.5fr)_minmax(18rem,1fr)] md:items-center md:gap-x-12 lg:gap-x-16">
        <h2 id="contact-title" className="heading-lg text-balance md:col-span-2">
          Have a thoughtful problem to solve?
        </h2>
        <p className="max-w-[60ch] text-base leading-7 text-zinc-300">
          I&apos;m open to full-time and contract opportunities. Email is the best way to discuss a role, project, or collaboration.
        </p>
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Start a conversation by email with ${personalInfo.email}`}
          className="group inline-flex min-h-[64px] w-full items-center justify-between gap-8 border-b border-white/25 pb-5 text-base font-semibold text-white transition-colors hover:border-brand hover:text-brand-soft"
        >
          <span>Start a conversation</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
