import { Calendar, MapPin } from "lucide-react";
import { experience, internship } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";

const positions = [experience, internship];
type Position = (typeof positions)[number];

function PositionMeta({ position }: { position: Position }) {
  return (
    <>
      <p className="font-medium text-zinc-300">{position.company}</p>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-zinc-500">
        <p className="inline-flex items-center gap-2">
          <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
          {position.period}
        </p>
        {"location" in position && typeof position.location === "string" ? (
          <p className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            {position.location}
          </p>
        ) : null}
      </div>
    </>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-pad">
      <div className="site-container">
        <div className="grid gap-8 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-12">
          <div>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                id="experience-title"
                title="Experience"
                description="Growing from backend development into full-stack product engineering at Broadstairs IT Solutions."
              />
            </div>
          </div>

          <ol aria-label="Employment history" className="min-w-0">
            {positions.map((position, index) => (
              <li
                key={position.role}
                className="grid gap-4 py-6 first:pt-0 md:grid-cols-[minmax(8rem,0.65fr)_minmax(0,1.35fr)] md:gap-x-6 md:gap-y-0"
              >
                <div className="hidden min-w-0 md:block md:pt-1">
                  <PositionMeta position={position} />
                </div>

                <div
                  className={`relative min-w-0 pl-7 ${index < positions.length - 1 ? "after:absolute after:left-[5px] after:top-[18px] after:bottom-[-3.375rem] after:w-px after:bg-brand/40 after:content-['']" : ""}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 h-3 w-3 rounded-full border border-brand bg-background"
                  />
                  <div className="mb-4 md:hidden">
                    <PositionMeta position={position} />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <h3 className="text-xl font-semibold leading-tight text-white sm:text-2xl">
                      {position.role}
                    </h3>
                    {index === 0 ? (
                      <span className="inline-flex shrink-0 items-center rounded-full border border-brand/40 bg-brand/10 px-2.5 py-1 text-[11px] font-semibold leading-none text-brand-soft">
                        Current
                      </span>
                    ) : null}
                  </div>
                  <p className="card-description mt-3 text-sm leading-6 text-zinc-300">
                    {position.summary}
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-brand-soft">
                    {position.points.map((point) => (
                      <li key={point} className="card-description text-sm leading-6 text-zinc-400">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
