import { Building2, Calendar, MapPin } from "lucide-react";
import { experience, internship } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section-pad border-t border-white/[0.06]"
    >
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                id="experience-title"
                eyebrow="Career"
                title="Experience"
                description="Growing from backend development into full-stack product engineering at Broadstairs IT Solutions."
              />
              <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                    Experience
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-white">3+ years</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                    API response
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-white">Up to 30% faster</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <div className="space-y-5">
            <Reveal>
              <article className="relative rounded-xl border border-white/10 bg-ink-card/70 p-6 sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-8 h-16 w-px bg-gradient-to-b from-brand to-transparent"
                />
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-brand/20 bg-brand/10 text-brand">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="heading-md text-xl">{experience.role}</h3>
                      <p className="mt-1 text-sm font-medium text-zinc-300">{experience.company}</p>
                    </div>
                  </div>
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-brand/20 bg-brand/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-brand">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    Current
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {experience.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {experience.location}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-6 text-zinc-400">{experience.summary}</p>
                <ul className="mt-6 space-y-3">
                  {experience.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-6 text-zinc-300">
                      <span aria-hidden="true" className="mt-2.5 h-1 w-4 shrink-0 rounded-full bg-brand/70" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <ul aria-label="Technologies used" className="mt-6 flex flex-wrap gap-2 border-t border-white/5 pt-5">
                  {experience.tech.map((tech) => <li key={tech} className="chip">{tech}</li>)}
                </ul>
              </article>
            </Reveal>

            <Reveal>
              <article className="rounded-xl border border-white/10 bg-ink-card/40 p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{internship.role}</h3>
                    <p className="mt-1 text-sm text-zinc-400">{internship.company}</p>
                  </div>
                </div>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-zinc-400">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {internship.period}
                </p>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{internship.summary}</p>
                <ul className="mt-3 space-y-2">
                  {internship.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-6 text-zinc-300">
                      <span aria-hidden="true" className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-brand/70" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <ul aria-label="Internship technologies" className="mt-4 flex flex-wrap gap-2">
                  {internship.tech.map((tech) => <li key={tech} className="chip">{tech}</li>)}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
