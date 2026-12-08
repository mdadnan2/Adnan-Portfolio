import { Cloud, Database, Layers, Network, Server, Sparkles } from "lucide-react";
import { capabilities } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";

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
        <SectionHeading
          id="capabilities-title"
          title="Technical focus"
          description="How I connect product behavior to dependable systems: clear boundaries, deliberate data rules, and repeatable delivery."
        />

        <div className="mt-10 grid gap-x-12 sm:grid-cols-2">
          {capabilities.map((capability) => {
            const Icon = icons[capability.icon];
            return (
              <article key={capability.title} className="grid gap-x-4 border-t border-white/15 py-6 sm:grid-cols-[2rem_1fr]">
                <Icon className="mt-1 h-5 w-5 text-brand" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-white">{capability.title}</h3>
                  <p className="card-description mt-2 max-w-[65ch] text-sm leading-6 text-zinc-300">{capability.description}</p>
                  <p className="mt-3 text-xs leading-5 text-zinc-500">{capability.practice}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
