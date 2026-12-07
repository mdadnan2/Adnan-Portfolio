import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { companyProjects, personalProjects, clientProjects, personalInfo } from "@/data/portfolio";
import { Footer } from "@/components/sections/footer";
import { Navigation } from "@/components/sections/navigation";
import { Reveal } from "@/components/reveal";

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
  company: "Company Project",
  personal: "Personal Project",
  client: "Client Project",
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
  projects: typeof companyProjects;
}) {
  if (!projects.length) return null;

  return (
    <section className="border-t border-white/[0.08] py-12 md:py-16" aria-labelledby={`${id}-title`}>
      <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">{String(projects.length).padStart(2, "0")} Projects</p>
          <h2 id={`${id}-title`} className="heading-md mt-2 text-2xl sm:text-3xl">{title}</h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-zinc-400">{description}</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <Reveal key={project.slug}>
            <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-card/60 transition-colors hover:border-brand/40">
              <Link href={`/work/${project.slug}`} className="relative block aspect-[16/9] overflow-hidden bg-ink-soft" aria-label={`Read the ${project.title} case study`}>
                <Image src={project.image.src} alt={project.image.alt} fill unoptimized sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
              </Link>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-soft">{ownershipLabel[project.ownership]}</p>
                  {project.year ? <span className="font-mono text-[11px] text-zinc-500">{project.year}</span> : null}
                </div>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">{project.category}</p>
                <h3 className="heading-md mt-3 text-xl sm:text-2xl">
                  <Link href={`/work/${project.slug}`} className="transition-colors hover:text-brand-soft">{project.title}</Link>
                </h3>
                <p className="mt-1 text-sm font-medium text-zinc-400">{project.subtitle}</p>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{project.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} highlights`}>
                  {project.tags.map((tag) => <li key={tag} className="chip">{tag}</li>)}
                </ul>
                <p className="mt-4 break-words font-mono text-[10px] leading-5 text-zinc-400">{project.tech.join(" · ")}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-4">
                  <Link href={`/work/${project.slug}`} className="link-arrow">
                    Case Study <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {project.repo ? (
                    <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-white" aria-label={`View ${project.title} source on GitHub (opens in a new tab)`}>
                      <Github className="h-4 w-4" aria-hidden="true" /> Source <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.demo ? (
                    <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-white" aria-label={`Open ${project.title} demo (opens in a new tab)`}>
                      Demo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.apiDocs ? (
                    <a href={project.apiDocs} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-white" aria-label={`Open ${project.title} API documentation (opens in a new tab)`}>
                      API Docs <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default function WorkPage() {
  return (
    <>
      <Navigation />
      <main id="main">
        <div className="container-page pb-8 pt-12 sm:pt-16 md:pb-12 md:pt-20">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow">Engineering Casebook</p>
              <h1 className="heading-xl mt-3">Work</h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
                A closer look at the systems, workflows, and engineering decisions behind company, personal, and client projects.
              </p>
              <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">{companyProjects.length} company · {personalProjects.length} personal · {clientProjects.length} client</p>
            </div>
          </Reveal>

          <div className="mt-10">
            <ProjectGroup id="company" title="Company Projects" description="Product work focused on healthcare workflows, access control, and document intelligence." projects={companyProjects} />
            <ProjectGroup id="personal" title="Personal Projects" description="Independent applications built around scheduling, meal operations, and lead discovery." projects={personalProjects} />
            <ProjectGroup id="client" title="Client Projects" description="Web and administration systems built for specific client workflows." projects={clientProjects} />
          </div>
          <div className="border-t border-white/[0.08] py-8">
            <Link href={personalInfo.social.github} target="_blank" rel="noreferrer" className="link-arrow">
              More on GitHub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
