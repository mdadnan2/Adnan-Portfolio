import { Cloud, Database, Layers, Network, Server, Sparkles } from "lucide-react";
import { capabilities } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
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
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="section-pad border-t border-white/[0.06]"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="capabilities-title"
            eyebrow="What I do"
            title="Engineering Capabilities"
            description="Depth across the stack, with backend at the core. I design APIs, build responsive interfaces, integrate AI, and ship to the cloud."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {capabilities.map((capability) => {
            const Icon = icons[capability.icon];
            return (
              <Reveal key={capability.title}>
                <article className="group relative h-full overflow-hidden rounded-xl border border-white/10 bg-ink-card/70 p-6 transition-colors duration-300 hover:border-brand/40">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-brand to-transparent transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="grid h-10 w-10 place-items-center rounded-lg border border-brand/20 bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="heading-md mt-5 text-lg sm:text-xl">
                    {capability.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    {capability.description}
                  </p>
                  <p className="mt-5 border-t border-white/5 pt-4 font-mono text-[11px] leading-5 text-zinc-400">
                    {capability.tech}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
