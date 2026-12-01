import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { about, certifications, education, personalInfo } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const facts = [
  { label: "Role", value: "Full-Stack Developer" },
  { label: "Focus", value: "Backend · AI/GenAI · Cloud" },
  { label: "Based in", value: "Pune, India" },
  { label: "Experience", value: "3+ years" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-pad border-t border-white/[0.06]"
    >
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              id="about-title"
              eyebrow="Background"
              title="About Me"
              description={about.headline}
            />
            <div className="mt-6 space-y-4">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="body-muted max-w-2xl">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={personalInfo.resumeUrl}
                download
                className="btn-primary"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                Connect on LinkedIn
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-xl border border-white/10 bg-ink-card/70 p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <div className="grid h-16 w-16 place-items-center rounded-xl bg-brand font-mono text-xl font-bold text-ink">
                  MA
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">
                    {personalInfo.name}
                  </p>
                  <p className="text-sm text-brand-soft">{personalInfo.title}</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-zinc-400">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {personalInfo.location}
                  </p>
                </div>
              </div>

              <dl className="mt-6 divide-y divide-white/5 border-t border-white/5">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-medium text-zinc-200">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 rounded-lg border border-white/5 bg-ink/60 p-4 font-mono text-[11px] leading-6 text-zinc-400">
                <p>
                  <span className="text-brand">const</span> philosophy ={" "}
                  <span className="text-zinc-300">&quot;clean, secure, fast&quot;</span>;
                </p>
                <p>
                  <span className="text-brand">const</span> next ={" "}
                  <span className="text-zinc-300">&quot;your project&quot;</span>;
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">Education</p>
            <h3 className="mt-3 text-base font-semibold text-white">{education.qualification}</h3>
            <p className="mt-1 text-sm text-zinc-300">{education.institution}</p>
            <p className="mt-1 font-mono text-xs text-zinc-400">{education.period}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">Certifications &amp; learning</p>
            <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {certifications.map((certification) => (
                <li key={certification} className="text-sm leading-6 text-zinc-300">{certification}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
