import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileJson, Globe, Github } from "lucide-react";
import {
  clientProjects,
  companyProjects,
  personalProjects,
  type Project,
} from "@/data/portfolio";
import { Footer } from "@/components/sections/footer";
import { Navigation } from "@/components/sections/navigation";
import { ProjectCategory } from "@/components/project-category";

export const metadata: Metadata = {
  title: "Full-Stack and Backend Projects",
  description:
    "Browse Mohammad Adnan’s full-stack and backend project case studies, including appointment scheduling, healthcare operations, meal management, and document question answering.",
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    siteName: "Mohammad Adnan Portfolio",
    title: "Full-Stack and Backend Projects | Mohammad Adnan",
    description:
      "Browse Mohammad Adnan’s full-stack and backend project case studies, including appointment scheduling, healthcare operations, meal management, and document question answering.",
    url: "/work",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mohammad Adnan, Full-Stack Developer, 3+ years in engineering, Pune, India, and his technology stack.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Full-Stack and Backend Projects | Mohammad Adnan",
    description:
      "Browse Mohammad Adnan’s full-stack and backend project case studies, including appointment scheduling, healthcare operations, meal management, and document question answering.",
    images: [
      {
        url: "/og-image.png",
        alt: "Mohammad Adnan, Full-Stack Developer, 3+ years in engineering, Pune, India, and his technology stack.",
      },
    ],
  },
};

function ProjectGroup({
  title,
  id,
  description,
  compactIntro = false,
  projects,
}: {
  title: string;
  id: string;
  description?: string;
  compactIntro?: boolean;
  projects: Project[];
}) {
  if (!projects.length) return null;

  return (
    <section className={compactIntro ? "mt-11 sm:mt-[52px]" : "mt-12 sm:mt-16"} aria-labelledby={`${id}-title`}>
      <div className={description ? "grid gap-3 border-b border-white/15 pb-5 sm:grid-cols-[0.75fr_1.25fr] sm:items-end sm:gap-10" : "border-b border-white/15 pb-8"}>
        <h2 id={`${id}-title`} className="heading-md">{title}</h2>
        {description ? <p className="max-w-[68ch] text-sm leading-6 text-zinc-400">{description}</p> : null}
      </div>

      <ol aria-label={`${title} projects`}>
        {projects.map((project, index) => (
          <li key={project.slug}>
            <article className={`grid grid-cols-[2rem_minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-x-2 gap-y-3 py-6 sm:grid-cols-[3.5rem_minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-x-8 sm:py-7 ${id === "client" && index === projects.length - 1 ? "pb-0 sm:pb-0" : "border-b border-white/15"}`}>
              <p className="min-w-0 font-sans text-xs tabular-nums text-brand-soft sm:pt-0.5">{String(index + 1).padStart(2, "0")}</p>

              <div className="min-w-0">
                <h3 className="text-lg font-semibold leading-tight text-white sm:text-xl">
                  <Link href={`/work/${project.slug}`} className="transition-colors hover:text-brand-soft">{project.title}</Link>
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>
                <ProjectCategory category={project.category} />
              </div>

              <div className="min-w-0 sm:-translate-y-0.5">
                <p className="min-w-0 text-sm leading-6 text-zinc-300">{project.summary}</p>
                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5" aria-label={`${project.title} technologies`}>
                  {project.tech.map((technology) => <li key={technology} className="tech-label">{technology}</li>)}
                </ul>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                  <Link href={`/work/${project.slug}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-soft underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current">
                    Read the {project.title} case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {project.ownership !== "client" && project.repo ? (
                    <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-brand-soft" aria-label={`${project.title} source on GitHub (opens in a new tab)`}>
                      <Github className="h-4 w-4" aria-hidden="true" /> GitHub repository
                    </a>
                  ) : null}
                  {project.demo ? (
                    <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-brand-soft" aria-label={`${project.title} live preview (opens in a new tab)`}>
                      <Globe className="h-4 w-4" aria-hidden="true" /> Live demo
                    </a>
                  ) : null}
                  {project.apiDocs ? (
                    <a href={project.apiDocs} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-brand-soft" aria-label={`${project.title} API documentation (opens in a new tab)`}>
                      <FileJson className="h-4 w-4" aria-hidden="true" /> API Docs
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function WorkPage() {
  return (
    <>
      <Navigation />
      <main id="main">
        <div className="site-container pb-10 pt-14 sm:pt-20">
          <div>
            <h1 className="font-display text-[32px] font-normal leading-[0.98] tracking-[-0.035em] text-white sm:text-[44px] md:text-[52px]">
              Selected Full-Stack Projects
            </h1>
            <p className="mt-5 max-w-[68ch] text-sm leading-6 text-zinc-300 sm:text-base sm:leading-7">
              Explore case studies spanning full-stack applications, backend systems, healthcare platforms, scheduling solutions, and AI-powered applications, with their engineering scope, technologies, and contributions.
            </p>
          </div>

          <ProjectGroup id="company" title="Company projects" compactIntro projects={companyProjects} />
          <ProjectGroup id="personal" title="Personal projects" projects={personalProjects} />
          <ProjectGroup id="client" title="Client projects" projects={clientProjects} />

        </div>
      </main>
      <Footer />
    </>
  );
}
