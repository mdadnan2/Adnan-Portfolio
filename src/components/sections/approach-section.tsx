import { Blocks, Gauge, ShieldCheck, Workflow } from "lucide-react";
import { approach } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";

const icons = {
  architecture: Blocks,
  security: ShieldCheck,
  performance: Gauge,
  reliability: Workflow,
} as const;

export function ApproachSection() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="section-pad border-t border-white/10">
      <div className="container-page">
        <SectionHeading
          id="approach-title"
          title="Engineering approach"
          description="A short set of principles that shape how I design, test, and ship software."
        />

        <div className="mt-9 grid gap-x-10 sm:grid-cols-2">
          {approach.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article key={item.title} className="grid gap-x-4 border-t border-white/15 py-5 sm:grid-cols-[1.75rem_1fr]">
                <Icon className="mt-1 h-5 w-5 text-brand" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="card-description mt-2 max-w-[65ch] text-sm leading-6 text-zinc-300">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
