import { Calendar, MapPin } from "lucide-react";
import { experience, internship } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-pad border-t border-white/10">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                id="experience-title"
                title="Experience"
                description="Growing from backend development into full-stack product engineering at Broadstairs IT Solutions."
              />
            </div>
          </div>

          <div>
            <article className="border-t border-white/15 py-6 sm:py-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">{experience.role}</h3>
                  <p className="mt-1 text-sm font-medium text-zinc-300">{experience.company}</p>
                </div>
                <span className="w-fit text-sm font-medium text-brand-soft">Current</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-500">
                <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4" aria-hidden="true" />{experience.period}</span>
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" aria-hidden="true" />{experience.location}</span>
              </div>
              <p className="card-description mt-4 max-w-[68ch] text-sm leading-6 text-zinc-300">{experience.summary}</p>
              <ul className="mt-4 space-y-2">
                {experience.points.map((point) => (
                  <li key={point} className="card-description max-w-[68ch] text-sm leading-6 text-zinc-400">{point}</li>
                ))}
              </ul>
            </article>

            <article className="border-t border-white/15 py-6 sm:py-7">
              <div>
                <h3 className="text-lg font-semibold text-white">{internship.role}</h3>
                <p className="mt-1 text-sm font-medium text-zinc-300">{internship.company}</p>
              </div>
              <p className="mt-3 inline-flex items-center gap-2 text-sm text-zinc-500"><Calendar className="h-4 w-4" aria-hidden="true" />{internship.period}</p>
              <p className="card-description mt-4 max-w-[68ch] text-sm leading-6 text-zinc-300">{internship.summary}</p>
              <ul className="mt-4 space-y-2">
                {internship.points.map((point) => (
                  <li className="card-description max-w-[68ch] text-sm leading-6 text-zinc-400" key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
