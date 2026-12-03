import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { featuredProjects, secondaryProjects } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function ProjectsSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="border-t border-white/[0.06] pb-20 pt-10 md:pb-28 md:pt-12"
    >
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              id="work-title"
              eyebrow="Portfolio"
              title="Selected Projects"
              description="Three case studies covering full-stack delivery, scheduling correctness, and retrieval-augmented AI — plus two supporting products."
            />
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
              03 featured / 02 supporting
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-6">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug}>
              <article className="group grid overflow-hidden rounded-xl border border-white/10 bg-ink-card/70 transition-colors duration-300 hover:border-brand/40 lg:grid-cols-2">
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-ink-soft lg:aspect-auto lg:min-h-[22rem] lg:border-b-0 ${
                    index % 2 === 1 ? "lg:order-2 lg:border-l" : "lg:border-r"
                  }`}
                >
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-soft">
                      {project.category}
                    </p>
                    <span className="font-mono text-[11px] text-zinc-400">
                      {String(index + 1).padStart(2, "0")} / {project.year}
                    </span>
                  </div>

                  <h3 className="heading-md mt-4 text-2xl sm:text-3xl">
                    <Link
                      href={`/work/${project.slug}`}
                      className="transition-colors hover:text-brand-soft"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-400">
                    {project.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-zinc-400">
                    {project.summary}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Project highlights">
                    {project.tags.map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 break-words font-mono text-[10px] leading-5 text-zinc-400">
                    {project.tech.join(" · ")}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-5">
                    <Link
                      href={`/work/${project.slug}`}
                      className="link-arrow"
                    >
                      View Case Study
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    {project.repo ? (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View Source for ${project.title} (opens in a new tab)`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        View Source
                      </a>
                    ) : null}
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View Live Demo for ${project.title} (opens in a new tab)`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        Live Demo
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {secondaryProjects.map((project, index) => (
            <Reveal key={project.slug}>
              <article className="group flex h-full flex-col rounded-xl border border-white/10 bg-ink-card/60 p-6 transition-colors duration-300 hover:border-brand/40">
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                    {project.category}
                  </p>
                  <ArrowUpRight
                    className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-brand"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="heading-md mt-4 text-lg sm:text-xl">
                  <Link
                    href={`/work/${project.slug}`}
                    className="transition-colors hover:text-brand-soft"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm font-medium text-zinc-400">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {project.summary}
                </p>
                <p className="mt-4 break-words font-mono text-[10px] leading-5 text-zinc-400">
                  {project.tech.join(" · ")}
                </p>
                <Link
                  href={`/work/${project.slug}`}
                  className="link-arrow mt-auto pt-5"
                >
                  View Case Study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
