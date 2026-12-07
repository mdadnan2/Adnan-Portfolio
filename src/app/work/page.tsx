import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import {
  clientProjects,
  companyProjects,
  personalInfo,
  personalProjects,
  type Project,
} from "@/data/portfolio";
import { Footer } from "@/components/sections/footer";
import { Navigation } from "@/components/sections/navigation";

export const metadata: Metadata = {
  title: "Work",
  description: "Company, personal, and client engineering projects by Mohammad Adnan.",
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    title: "Work | Mohammad Adnan",
    description: "Explore company, personal, and client engineering projects.",
    url: "/work",
  },
  twitter: {
    card: "summary_large_image",
    title: "Work | Mohammad Adnan",
    description: "Explore company, personal, and client engineering projects.",
  },
};

const ownershipLabel = {
  company: "Company",
  personal: "Personal",
  client: "Client",
} as const;

function ProjectGroup({
  title,
  id,
  description,
  projects,
}: {
  title: string;
  id: string;
  description: string;
  projects: Project[];
}) {
  if (!projects.length) return null;

  return (
    <section className="mt-12 sm:mt-16" aria-labelledby={`${id}-title`}>
      <div className="grid gap-3 border-b border-white/15 pb-5 sm:grid-cols-[0.75fr_1.25fr] sm:items-end sm:gap-10">
        <h2 id={`${id}-title`} className="heading-md">{title}</h2>
        <p className="max-w-[68ch] text-sm leading-6 text-zinc-400">{description}</p>
      </div>

      <ol aria-label={`${title} projects`}>
        {projects.map((project, index) => (
          <li key={project.slug}>
            <article className="grid gap-x-6 gap-y-3 border-b border-white/15 py-6 sm:grid-cols-[3.5rem_minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-x-8 sm:py-7">
              <p className="font-mono text-xs tabular-nums text-brand-soft sm:pt-1">{String(index + 1).padStart(2, "0")}</p>

              <div className="min-w-0">
                <p className="text-xs text-zinc-500">{ownershipLabel[project.ownership]} project{project.year ? ` · ${project.year}` : ""}</p>
                <h3 className="mt-2 text-lg font-semibold leading-tight text-white sm:text-xl">
                  <Link href={`/work/${project.slug}`} className="transition-colors hover:text-brand-soft">{project.title}</Link>
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>
                <p className="mt-2 text-xs leading-5 text-zinc-500">{project.category}</p>
              </div>

              <div className="min-w-0">
                <p className="max-w-[68ch] text-sm leading-6 text-zinc-300">{project.summary}</p>
                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5" aria-label={`${project.title} technologies`}>
                  {project.tech.map((technology) => <li key={technology} className="tech-label">{technology}</li>)}
                </ul>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                  <Link href={`/work/${project.slug}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-soft underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current">
                    Case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {project.repo ? (
                    <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-brand-soft" aria-label={`${project.title} source on GitHub (opens in a new tab)`}>
                      <Github className="h-4 w-4" aria-hidden="true" /> Source <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.demo ? (
                    <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-brand-soft" aria-label={`${project.title} demo (opens in a new tab)`}>
                      Demo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.apiDocs ? (
                    <a href={project.apiDocs} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-brand-soft" aria-label={`${project.title} API documentation (opens in a new tab)`}>
                      API docs <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
        <div className="container-page pb-16 pt-14 sm:pb-20 sm:pt-20">
          <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="max-w-3xl">
              <h1 className="heading-xl">Work</h1>
              <p className="mt-5 max-w-[68ch] text-base leading-7 text-zinc-300 sm:text-lg">
                Company, personal, and client projects with their product context, implementation details, and engineering decisions.
              </p>
            </div>
            <p className="text-sm text-zinc-500">
              {companyProjects.length} company <span aria-hidden="true">·</span> {personalProjects.length} personal <span aria-hidden="true">·</span> {clientProjects.length} client
            </p>
          </div>

          <ProjectGroup id="company" title="Company projects" description="Healthcare and document intelligence work, presented with the scope and implementation details that can be verified." projects={companyProjects} />
          <ProjectGroup id="personal" title="Personal projects" description="Independent applications for meal operations, appointment scheduling, and business lead discovery." projects={personalProjects} />
          <ProjectGroup id="client" title="Client projects" description="Web applications and administration workflows built for specific client needs." projects={clientProjects} />

          <div className="mt-10 border-t border-white/15 pt-5">
            <Link href={personalInfo.social.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-brand-soft">
              More public repositories <ArrowRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
