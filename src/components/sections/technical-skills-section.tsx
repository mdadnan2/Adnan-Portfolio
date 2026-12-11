import {
  Atom,
  Boxes,
  BrainCircuit,
  Braces,
  Cloud,
  CodeXml,
  Container,
  Database,
  FileJson,
  Flame,
  GitBranch,
  Github,
  Hexagon,
  Network,
  Paintbrush,
  PanelsTopLeft,
  Route,
  ScanSearch,
  Search,
  Server,
  Sparkles,
  TestTube,
  Triangle,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { technicalSkillCategories, type SkillCategoryIcon, type SkillTechnologyIcon } from "@/data/portfolio";

const categoryIcons: Record<SkillCategoryIcon, LucideIcon> = {
  frontend: PanelsTopLeft,
  backend: Server,
  database: Database,
  ai: BrainCircuit,
  cloud: Cloud,
  tools: Wrench,
};

const technologyIcons: Record<SkillTechnologyIcon, LucideIcon> = {
  atom: Atom,
  triangle: Triangle,
  braces: Braces,
  paintbrush: Paintbrush,
  code: CodeXml,
  hexagon: Hexagon,
  boxes: Boxes,
  route: Route,
  flame: Flame,
  zap: Zap,
  database: Database,
  workflow: Workflow,
  network: Network,
  sparkles: Sparkles,
  search: Search,
  "scan-search": ScanSearch,
  brain: BrainCircuit,
  cloud: Cloud,
  container: Container,
  git: GitBranch,
  github: Github,
  test: TestTube,
  file: FileJson,
};

export function TechnicalSkillsSection() {
  return (
    <section id="technical-skills" aria-labelledby="technical-skills-title" className="section-pad">
      <div className="site-container">
        <h2 id="technical-skills-title" className="heading-lg text-balance">
          Technical Skills
        </h2>

        <div className="mt-8 grid auto-rows-fr gap-3 md:mt-10 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {technicalSkillCategories.map((category) => {
            const CategoryIcon = categoryIcons[category.icon];

            return (
              <article
                key={category.title}
                className="group flex h-full min-w-0 flex-col rounded-lg border border-white/10 bg-surface/55 p-5 transition-colors duration-200 hover:border-brand/60 motion-reduce:transition-none sm:p-6"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-sm border border-brand/25 bg-brand/5 text-brand-soft transition-colors group-hover:border-brand/45">
                    <CategoryIcon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="min-w-0 font-display text-xl leading-tight tracking-[-0.02em] text-white">
                    {category.title}
                  </h3>
                </div>

                <ul className="mt-4 flex flex-wrap content-start gap-2">
                  {category.technologies.map((technology) => {
                    const TechnologyIcon = technologyIcons[technology.icon];

                    return (
                      <li
                        key={technology.name}
                        className="inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-sm border border-brand/20 bg-background/35 px-2 py-1 text-xs leading-5 text-zinc-300"
                      >
                        <TechnologyIcon className="h-3.5 w-3.5 shrink-0 text-brand-soft" strokeWidth={1.75} aria-hidden="true" />
                        <span className="min-w-0 [overflow-wrap:anywhere]">{technology.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
