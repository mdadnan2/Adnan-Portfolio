import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { githubRepositories, personalInfo } from "@/data/portfolio";
import { Footer } from "@/components/sections/footer";
import { Navigation } from "@/components/sections/navigation";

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
        <div className="site-container pb-16 pt-14 sm:pb-20 sm:pt-20">
          <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="max-w-3xl">
              <h1 className="heading-xl">GitHub</h1>
              <p className="mt-5 max-w-[68ch] text-base leading-7 text-zinc-300 sm:text-lg">
                A curated selection of public repositories and the systems behind them. For the complete project casebooks, visit Work.
              </p>
            </div>
            <a href={personalInfo.social.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-soft underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current sm:mb-1">
              <Github className="h-4 w-4" aria-hidden="true" /> GitHub profile <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          <section className="mt-10" aria-labelledby="repositories-title">
            <h2 id="repositories-title" className="sr-only">Selected public repositories</h2>
            <ul>
              {githubRepositories.map((repository) => (
                <li key={repository.name}>
                  <article className="grid gap-4 border-t border-white/15 py-6 md:grid-cols-[minmax(12rem,0.75fr)_1.25fr_auto] md:items-start md:gap-10">
                    <div className="min-w-0">
                      <h3 className="break-words text-base font-semibold text-white sm:text-lg">{repository.name}</h3>
                      <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1" aria-label={`${repository.name} technologies`}>
                        {repository.tech.map((technology) => (
                          <li key={technology} className="text-xs text-zinc-500">{technology}</li>
                        ))}
                      </ul>
                    </div>
                    <p className="max-w-[68ch] text-sm leading-6 text-zinc-300">{repository.description}</p>
                    <Link href={repository.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-soft underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current md:justify-self-end">
                      View repository <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </Link>
                  </article>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-2 border-t border-white/15 pt-5">
            <Link href="/work" className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-brand-soft">
              Explore all case studies <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
