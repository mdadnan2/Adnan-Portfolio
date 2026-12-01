import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo, skillChips } from "@/data/portfolio";

const focusAreas = ["Full-Stack", "Backend", "GenAI", "Cloud"];

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg opacity-[0.5] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
        <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-brand/10 blur-[120px]" />
        <div className="absolute -bottom-56 left-1/3 h-[28rem] w-[28rem] rounded-full bg-brand/[0.06] blur-[120px]" />
      </div>

      <div className="container-page max-w-[80rem] pb-14 pt-14 sm:pt-[4.5rem] md:pb-16 lg:pt-20 xl:pt-24">
        <div className="grid min-w-0 grid-cols-1 items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 xl:gap-12">
          <div className="min-w-0 text-center md:text-left">
            <h1 id="hero-title">
              <span className="block text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.5rem] xl:text-[4.2rem]">
                Mohammad Adnan
              </span>
              <span className="mt-3 block font-mono text-xs font-medium uppercase tracking-[0.15em] text-brand sm:text-base sm:tracking-[0.22em]">
                FULL-STACK DEVELOPER
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-[37rem] text-base leading-7 text-zinc-300 text-balance md:mx-0 md:text-[17px] md:leading-7">
              {personalInfo.tagline}
            </p>

            <ul
              aria-label="Primary technology stack"
              className="mt-6 flex flex-wrap justify-center gap-x-1.5 gap-y-1 font-sans text-xs md:justify-start"
            >
              {skillChips.map((skill, index) => (
                <li key={skill} className="inline-flex items-center gap-1.5">
                  <span className="text-zinc-400">
                    {skill}
                  </span>
                  {index < skillChips.length - 1 ? (
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                  ) : null}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-4 md:justify-start">
              <Link href="/#work" className="btn-hero-primary">
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={personalInfo.resumeUrl}
                download
                className="btn-hero-secondary whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            </div>

            <ul
              aria-label="Social links"
              className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-0 sm:gap-x-6 md:justify-start"
            >
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="group inline-flex min-h-10 items-center gap-2 text-[15px] font-medium leading-6 text-zinc-400 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-brand-soft" aria-hidden="true" />
                  Email
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-10 items-center gap-2 text-[15px] font-medium leading-6 text-zinc-400 transition-colors hover:text-white"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-brand-soft" aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-10 items-center gap-2 text-[15px] font-medium leading-6 text-zinc-400 transition-colors hover:text-white"
                >
                  <Github className="h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-brand-soft" aria-hidden="true" />
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div className="relative mx-auto min-w-0 w-full max-w-[22.5rem]">
            <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-brand/[0.06] blur-2xl" />

            <div className="overflow-hidden rounded-xl border border-white/10 bg-ink-card/90 shadow-[0_20px_50px_-32px_rgba(0,0,0,0.9)]">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-3.5 py-2.5">
                <span className="h-2 w-2 rounded-full bg-white/15" aria-hidden="true" />
                <span className="h-2 w-2 rounded-full bg-white/15" aria-hidden="true" />
                <span className="h-2 w-2 rounded-full bg-brand/70" aria-hidden="true" />
                <span className="ml-1.5 font-mono text-[10px] text-zinc-400">
                  adnan@portfolio
                </span>
              </div>

              <div className="space-y-2.5 p-3.5 font-mono text-[11px] sm:p-4 sm:text-xs">
                <p className="text-zinc-400">
                  <span className="text-brand">$</span> Focus
                </p>
                <ul className="divide-y divide-white/5">
                  {focusAreas.map((area) => (
                    <li key={area} className="flex items-center justify-between py-1.5">
                      <span className="text-zinc-300">{area}</span>
                      <span className="font-semibold text-brand" aria-label="complete">✓</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
