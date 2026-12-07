import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { githubRepositories, personalInfo } from "@/data/portfolio";
import { Footer } from "@/components/sections/footer";
import { Navigation } from "@/components/sections/navigation";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "GitHub",
  description: "A curated selection of public GitHub repositories by Mohammad Adnan.",
  alternates: { canonical: "/github" },
  openGraph: {
    type: "website",
    title: "GitHub | Mohammad Adnan",
    description: "Selected public repositories and the technologies behind them.",
    url: "/github",
  },
  twitter: {
    card: "summary_large_image",
    title: "GitHub | Mohammad Adnan",
    description: "Selected public repositories and the technologies behind them.",
  },
};

export default function GithubPage() {
  return (
    <>
      <Navigation />
      <main id="main">
        <div className="container-page pb-20 pt-12 sm:pt-16 md:pb-28 md:pt-20">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow">Code & Repositories</p>
              <h1 className="heading-xl mt-3">GitHub</h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
                A small selection of public repositories, presented as source code projects. For the complete project casebooks, visit Work.
              </p>
              <Link href={personalInfo.social.github} target="_blank" rel="noreferrer" className="btn-secondary mt-6">
                <Github className="h-4 w-4" aria-hidden="true" />
                Visit GitHub Profile
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <section className="mt-12 border-t border-white/[0.08] pt-8" aria-labelledby="repositories-title">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Selected Public Repositories</p>
                <h2 id="repositories-title" className="heading-md mt-2">Repository index</h2>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">{String(githubRepositories.length).padStart(2, "0")} repos</span>
            </div>

            <ul className="grid gap-4 md:grid-cols-2">
              {githubRepositories.map((repository) => (
                <li key={repository.name}>
                  <Reveal>
                    <article className="flex h-full flex-col rounded-xl border border-white/10 bg-ink-card/60 p-5 transition-colors hover:border-brand/40 sm:p-6">
                      <div className="flex items-start justify-between gap-4">
                        <Github className="mt-0.5 h-5 w-5 shrink-0 text-brand-soft" aria-hidden="true" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">Public Repository</span>
                      </div>
                      <h3 className="mt-5 break-words font-mono text-base font-semibold text-white sm:text-lg">{repository.name}</h3>
                      <p className="mt-3 text-sm leading-6 text-zinc-400">{repository.description}</p>
                      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${repository.name} technologies`}>
                        {repository.tech.map((technology) => <li className="chip" key={technology}>{technology}</li>)}
                      </ul>
                      <Link href={repository.url} target="_blank" rel="noreferrer" className="link-arrow mt-auto pt-5">
                        View Repository <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </Link>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
