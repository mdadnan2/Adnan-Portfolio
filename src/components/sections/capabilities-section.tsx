import { Cloud, Database, Layers, Network, Server, Sparkles } from "lucide-react";
import { capabilities } from "@/data/portfolio";

const icons = {
  backend: Server,
  fullstack: Layers,
  systems: Network,
  database: Database,
  ai: Sparkles,
  cloud: Cloud,
} as const;

export function CapabilitiesSection() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="section-pad">
      <div className="site-container">
        <div className="grid gap-4 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:items-end xl:gap-16">
          <h2 id="capabilities-title" className="heading-lg text-balance">
            Technical focus
          </h2>
          <p className="body-muted max-w-[60ch] text-balance xl:pb-1">
            How I connect product behavior to dependable systems: clear boundaries, deliberate data rules, and repeatable delivery.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-5">
          {capabilities.map((capability) => {
            const Icon = icons[capability.icon];
            return (
              <article
                key={capability.title}
                tabIndex={0}
                className="group grid h-full min-w-0 grid-cols-[1.5rem_minmax(0,1fr)] gap-x-4 rounded-lg border border-white/10 bg-surface/55 p-5 transition-colors duration-200 hover:border-brand/60 focus-visible:border-brand/60 focus-visible:outline-offset-2 motion-reduce:transition-none sm:p-6"
              >
                <Icon className="mt-1 h-5 w-5 text-brand transition-colors duration-200 group-hover:text-brand-soft group-focus-visible:text-brand-soft motion-reduce:transition-none" aria-hidden="true" />
                <div className="flex min-w-0 flex-col">
                  <h3 className="font-semibold text-white transition-colors duration-200 group-hover:text-brand-soft group-focus-visible:text-brand-soft motion-reduce:transition-none">{capability.title}</h3>
                  <p className="card-description mt-2 max-w-[65ch] text-sm leading-6 text-zinc-300">{capability.description}</p>
                  <p className="mt-auto pt-3 text-xs leading-5 text-zinc-500">{capability.practice}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
