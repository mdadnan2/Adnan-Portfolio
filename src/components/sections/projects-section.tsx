import Link from "next/link";
import { ArrowRight, Globe, Github } from "lucide-react";
import { featuredProjects } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCategory } from "@/components/project-category";

export function ProjectsSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="work-section border-y border-white/10">
      <div className="site-container pb-12 pt-16 sm:pb-14 sm:pt-20 lg:pb-16 lg:pt-24">
        <Reveal>
          <SectionHeading
            id="work-title"
            title="Selected systems, built for real workflows."
            description="A closer look at the product problems, engineering scope, and technologies behind my work."
            className="max-w-none"
            titleClassName="text-[32px] leading-[0.98] tracking-[-0.035em] sm:text-[44px] md:text-[52px]"
            descriptionClassName="mt-5 max-w-[68ch] text-wrap text-sm leading-6 text-zinc-300 sm:text-base sm:leading-7"
          />
        </Reveal>

        <div className="mt-10">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug}>
              <article className={`project-row group grid gap-x-8 gap-y-4 border-t border-white/15 py-7 sm:grid-cols-[4rem_minmax(0,0.9fr)_minmax(0,1.1fr)] sm:py-8 lg:gap-x-12 ${index === featuredProjects.length - 1 ? "last-project-row" : ""}`}>
                <p className="font-sans text-xs tabular-nums text-brand-soft sm:pt-1">
                  {String(index + 1).padStart(2, "0")} / {String(featuredProjects.length).padStart(2, "0")}
                </p>

                <div className="min-w-0">
                  <h3 className="text-lg font-semibold leading-tight text-white sm:text-xl">
                    <Link href={`/work/${project.slug}`} className="transition-colors hover:text-brand-soft">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>
                  <ProjectCategory category={project.category} />
                </div>

                <div className="min-w-0 sm:pt-0.5">
                  <p className="project-description max-w-[68ch] text-sm leading-6 text-zinc-300">{project.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-2 gap-y-2" aria-label={`${project.title} technologies`}>
                    {project.tech.map((technology) => (
                      <li key={technology} className="tech-label">{technology}</li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                    <Link href={`/work/${project.slug}`} className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-soft underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current">
                      Case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    {project.repo ? (
                      <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-brand-soft" aria-label={`${project.title} source on GitHub (opens in a new tab)`}>
                        <Github className="h-4 w-4" aria-hidden="true" /> Source
                      </a>
                    ) : null}
                    {project.demo ? (
                      <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-brand-soft" aria-label={`${project.title} live preview (opens in a new tab)`}>
                        <Globe className="h-4 w-4" aria-hidden="true" /> Live Preview
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 flex justify-end">
          <Link href="/work" className="inline-flex min-h-[44px] items-center gap-0.5 text-sm font-semibold text-brand-soft underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current">
            See all projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
