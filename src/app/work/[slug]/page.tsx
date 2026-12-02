import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  Check,
  Download,
  ExternalLink,
  Github,
  Mail,
} from "lucide-react";
import { Navigation } from "@/components/sections/navigation";
import { Footer } from "@/components/sections/footer";
import { ArchitectureDiagram } from "@/components/case-study/architecture-diagram";
import { Reveal } from "@/components/reveal";
import { personalInfo, projects } from "@/data/portfolio";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      url: `/work/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
    },
  };
}

const tableOfContents = [
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "architecture", label: "Architecture" },
  { id: "features", label: "Key Features" },
  { id: "challenges", label: "Challenges" },
  { id: "outcome", label: "Outcome" },
];

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];
  const previousProject =
    projects[(index - 1 + projects.length) % projects.length];

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    url: `https://www.mdadnan.site/work/${project.slug}`,
    keywords: project.tech.join(", "),
    creator: {
      "@type": "Person",
      name: personalInfo.name,
      url: "https://www.mdadnan.site/",
    },
  };

  return (
    <>
      <Navigation />

      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
        />

        <article>
          <div className="container-page pt-10 sm:pt-14">
            <Link
              href="/#work"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-brand"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to projects
            </Link>

            <div className="mt-6 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">
                  {project.category}
                </p>
                <h1 className="heading-xl mt-3 text-balance">{project.title}</h1>
                <p className="mt-3 text-lg font-medium text-zinc-300">
                  {project.subtitle}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400">
                  {project.summary}
                </p>
                {project.repo || project.demo ? (
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
                    {project.repo ? (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View source for ${project.title} (opens in a new tab)`}
                        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-soft"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        View source
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View live demo for ${project.title} (opens in a new tab)`}
                        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        Live demo
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>

              <dl className="grid grid-cols-2 gap-4 rounded-xl border border-white/10 bg-ink-card/60 p-5">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                    Role
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-white">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                    Year
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-white">
                    {project.year}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                    Stack
                  </dt>
                  <dd className="mt-1 font-mono text-[11px] leading-5 text-zinc-300">
                    {project.tech.join(" · ")}
                  </dd>
                </div>
              </dl>
            </div>

            <figure className="mt-10">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-ink-card">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={1200}
                  height={750}
                  unoptimized
                  priority
                  sizes="(min-width: 1152px) 1100px, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-xs text-zinc-400">
                {project.image.caption}
              </figcaption>
            </figure>
          </div>

          <div className="container-page grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16 lg:py-20">
            <div className="min-w-0">
              <Reveal>
                <section id="problem" aria-labelledby="problem-title">
                  <h2 id="problem-title" className="heading-md">
                    <span className="mr-3 font-mono text-sm text-brand">01</span>
                    Problem
                  </h2>
                  <p className="mt-4 body-muted">{project.problem}</p>
                </section>
              </Reveal>

              <Reveal>
                <section
                  id="solution"
                  aria-labelledby="solution-title"
                  className="mt-12 border-t border-white/[0.06] pt-10"
                >
                  <h2 id="solution-title" className="heading-md">
                    <span className="mr-3 font-mono text-sm text-brand">02</span>
                    Solution
                  </h2>
                  <p className="mt-4 body-muted">{project.solution}</p>
                </section>
              </Reveal>

              <Reveal>
                <section
                  id="architecture"
                  aria-labelledby="architecture-title"
                  className="mt-12 border-t border-white/[0.06] pt-10"
                >
                  <h2 id="architecture-title" className="heading-md">
                    <span className="mr-3 font-mono text-sm text-brand">03</span>
                    Architecture
                  </h2>
                  <p className="mt-4 body-muted">
                    The system is split into clear layers so each concern stays
                    independently testable and easy to change.
                  </p>
                  <div className="mt-6">
                    <ArchitectureDiagram nodes={project.architecture} />
                  </div>
                  <ul className="mt-6 space-y-3">
                    {project.architectureNotes.map((note) => (
                      <li
                        key={note}
                        className="flex gap-3 text-sm leading-6 text-zinc-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1 w-4 shrink-0 rounded-full bg-brand/70"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal>
                <section
                  id="features"
                  aria-labelledby="features-title"
                  className="mt-12 border-t border-white/[0.06] pt-10"
                >
                  <h2 id="features-title" className="heading-md">
                    <span className="mr-3 font-mono text-sm text-brand">04</span>
                    Key Features
                  </h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-3 rounded-lg border border-white/10 bg-ink-card/50 p-4 text-sm leading-6 text-zinc-300"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal>
                <section
                  id="challenges"
                  aria-labelledby="challenges-title"
                  className="mt-12 border-t border-white/[0.06] pt-10"
                >
                  <h2 id="challenges-title" className="heading-md">
                    <span className="mr-3 font-mono text-sm text-brand">05</span>
                    Challenges &amp; Learnings
                  </h2>
                  <div className="mt-5 space-y-4">
                    {project.challenges.map((item) => (
                      <div
                        key={item.challenge}
                        className="rounded-lg border border-white/10 bg-ink-card/50 p-5"
                      >
                        <p className="text-sm font-semibold text-white">
                          {item.challenge}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-zinc-400">
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
                            Solution
                          </span>{" "}
                          {item.solution}
                        </p>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-6 space-y-3">
                    {project.learnings.map((learning) => (
                      <li
                        key={learning}
                        className="flex gap-3 text-sm leading-6 text-zinc-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1 w-4 shrink-0 rounded-full bg-brand/70"
                        />
                        <span>{learning}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal>
                <section
                  id="outcome"
                  aria-labelledby="outcome-title"
                  className="mt-12 border-t border-white/[0.06] pt-10"
                >
                  <h2 id="outcome-title" className="heading-md">
                    <span className="mr-3 font-mono text-sm text-brand">06</span>
                    Outcome &amp; Impact
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {project.outcome.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-6 text-zinc-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1 w-4 shrink-0 rounded-full bg-brand/70"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <div className="mt-12 flex flex-wrap gap-2 border-t border-white/[0.06] pt-8">
                {project.tech.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-6">
                <nav
                  aria-label="Case study sections"
                  className="rounded-xl border border-white/10 bg-ink-card/60 p-5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    On this page
                  </p>
                  <ul className="mt-3 space-y-1">
                    {tableOfContents.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="flex min-h-[36px] items-center rounded-md px-2 text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="rounded-xl border border-white/10 bg-ink-card/60 p-5">
                  <p className="text-sm font-semibold text-white">
                    Need a full-stack developer?
                  </p>
                  <p className="mt-2 text-xs leading-5 text-zinc-400">
                    I build production systems with backend depth and practical AI.
                  </p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-soft"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Get in touch
                  </a>
                </div>
              </div>
            </aside>
          </div>

          <nav
            aria-label="Project navigation"
            className="container-page grid gap-3 border-t border-white/[0.06] py-10 sm:grid-cols-2"
          >
            <Link
              href={`/work/${previousProject.slug}`}
              className="group rounded-xl border border-white/10 bg-ink-card/50 p-5 transition-colors hover:border-brand/40"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous project
              </span>
              <span className="mt-2 block text-base font-semibold text-white group-hover:text-brand-soft">
                {previousProject.title}
              </span>
            </Link>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group rounded-xl border border-white/10 bg-ink-card/50 p-5 text-right transition-colors hover:border-brand/40"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                Next project
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-2 block text-base font-semibold text-white group-hover:text-brand-soft">
                {nextProject.title}
              </span>
            </Link>
          </nav>

          <div className="container-page pb-16">
            <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-white/10 bg-ink-card/60 p-6 text-center sm:flex-row sm:text-left">
              <div>
                <p className="text-base font-semibold text-white">
                  Want the full story or the code?
                </p>
                <p className="mt-1 text-sm text-zinc-400">
                  Reach out and I&apos;ll walk you through the architecture.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <a href={`mailto:${personalInfo.email}`} className="btn-primary">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Contact
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="btn-secondary"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Resume
                </a>
              </div>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
