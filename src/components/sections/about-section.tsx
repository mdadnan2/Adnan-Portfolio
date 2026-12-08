import { ArrowUpRight, Download } from "lucide-react";
import { about, certifications, education, personalInfo } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad border-t border-white/10">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <SectionHeading id="about-title" title="About me" description={about.headline} />
          <div className="max-w-[68ch]">
            <div className="space-y-4">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-7 text-zinc-300">{paragraph}</p>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
              <a href={personalInfo.resumeUrl} download className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-soft underline underline-offset-4 transition-colors hover:text-white">
                <Download className="h-4 w-4" aria-hidden="true" /> Download resume
              </a>
              <a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-zinc-300 underline decoration-transparent underline-offset-4 transition-colors hover:text-brand-soft hover:decoration-current">
                LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-8 border-t border-white/15 pt-7 md:grid-cols-[0.75fr_1.25fr]">
          <div>
            <h3 className="text-sm font-semibold text-white">Education</h3>
            <p className="mt-3 text-base font-medium text-zinc-200">{education.qualification}</p>
            <p className="mt-1 text-sm text-zinc-400">{education.institution}</p>
            <p className="mt-1 text-sm text-zinc-500">{education.period}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Certifications &amp; learning</h3>
            <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {certifications.map((certification) => (
                <li key={certification} className="text-sm leading-6 text-zinc-400">{certification}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
