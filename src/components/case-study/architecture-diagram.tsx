import { Fragment } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { ArchitectureNode } from "@/data/portfolio";

type ArchitectureDiagramProps = {
  nodes: ArchitectureNode[];
  accentNodeBorders?: boolean;
};

export function ArchitectureDiagram({ nodes, accentNodeBorders = false }: ArchitectureDiagramProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-ink-card/60 p-4 sm:p-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-stretch">
        {nodes.map((node, index) => (
          <Fragment key={node.label}>
            <div className={`flex-1 rounded-lg border ${accentNodeBorders ? "border-brand/40" : "border-white/10"} bg-background/60 p-4`}>
              <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-brand-soft">
                Layer {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-2 text-sm font-semibold text-white">
                {node.label}
              </p>
              <p className="mt-1.5 text-xs leading-5 text-zinc-400">
                {node.detail}
              </p>
            </div>
            {index < nodes.length - 1 ? (
              <div
                aria-hidden="true"
                className="flex items-center justify-center text-brand/70"
              >
                <ArrowDown className="h-4 w-4 md:hidden" />
                <ArrowRight className="hidden h-4 w-4 md:block" />
              </div>
            ) : null}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
