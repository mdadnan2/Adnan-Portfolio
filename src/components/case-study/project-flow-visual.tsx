import { Fragment } from "react";
import {
  BadgeCheck,
  Ban,
  BrainCircuit,
  BookOpen,
  CalendarCheck,
  CalendarDays,
  CalendarOff,
  Calculator,
  ChartBar,
  ClipboardCheck,
  ClipboardList,
  Clock3,
  CreditCard,
  Download,
  FileInput,
  FileSearch,
  FlaskConical,
  Globe,
  History,
  Layers,
  ListChecks,
  ListFilter,
  Mail,
  MessageSquareText,
  Package,
  ReceiptText,
  ScanSearch,
  Scissors,
  Search,
  ShieldCheck,
  Tag,
  Upload,
  UserPlus,
  UserRoundPen,
  UsersRound,
  Utensils,
  WalletCards,
  ArrowDown,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import type { ProjectFlow, ProjectFlowIcon } from "@/data/portfolio";

type ProjectFlowVisualProps = {
  flow: ProjectFlow;
};

const flowIcons: Record<ProjectFlowIcon, LucideIcon> = {
  search: Search,
  calendar: CalendarDays,
  clipboard: ClipboardList,
  payment: CreditCard,
  shield: ShieldCheck,
  check: BadgeCheck,
  test: FlaskConical,
  tag: Tag,
  receipt: ReceiptText,
  users: UsersRound,
  history: History,
  upload: Upload,
  document: FileSearch,
  chunk: Scissors,
  vector: ScanSearch,
  ai: BrainCircuit,
  schedule: CalendarDays,
  breaks: CalendarOff,
  booking: CalendarCheck,
  availability: Calculator,
  slots: Clock3,
  meal: Utensils,
  cancel: Ban,
  bulk: Layers,
  pricing: WalletCards,
  analytics: ChartBar,
  discovery: Search,
  manual: UserPlus,
  import: FileInput,
  normalize: ListChecks,
  dedupe: ScanSearch,
  review: ListFilter,
  export: Download,
  student: UserPlus,
  profile: UserRoundPen,
  course: BookOpen,
  notification: ClipboardCheck,
  package: Package,
  public: Globe,
  enquiry: Mail,
  status: ClipboardCheck,
  "follow-up": MessageSquareText,
};

export function ProjectFlowVisual({ flow }: ProjectFlowVisualProps) {
  const nodeById = new Map(flow.nodes.map((node) => [node.id, node]));
  const stages = [...new Set(flow.nodes.map((node) => node.stage))].sort(
    (a, b) => a - b
  );

  return (
    <figure className="project-flow-surface min-w-0 overflow-hidden rounded-xl border border-white/12 p-4 sm:p-6 lg:p-7">
      <figcaption className="mb-5 font-display text-lg leading-tight text-white sm:mb-6 sm:text-xl">
        {flow.title}
      </figcaption>

      <div className="flex min-w-0 flex-col gap-2 xl:flex-row xl:items-stretch">
        {stages.map((stage, index) => {
          const stageNodes = flow.nodes.filter((node) => node.stage === stage);
          const nextStage = stages[index + 1];
          const hasNextConnection = flow.connections.some((connection) => {
            const fromNode = nodeById.get(connection.from);
            const toNode = nodeById.get(connection.to);
            return fromNode?.stage === stage && toNode?.stage === nextStage;
          });

          return (
            <Fragment key={stage}>
              <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
                {stageNodes.map((node) => {
                  const Icon = flowIcons[node.icon];

                  return (
                    <div
                      key={node.id}
                      className="flex min-h-[76px] min-w-0 items-start gap-3 rounded-lg border border-brand/25 bg-background/55 p-3 sm:p-4 xl:min-h-[118px] xl:flex-col xl:gap-2 xl:p-3"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-sm border border-brand/25 bg-brand/5 text-brand-soft xl:h-7 xl:w-7">
                        <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold leading-5 text-white xl:text-xs xl:leading-4">
                          {node.label}
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-zinc-400 xl:text-[10px] xl:leading-4">
                          {node.detail}
                        </span>
                      </span>
                    </div>
                  );
                })}
              </div>

              {hasNextConnection ? (
                <div
                  aria-hidden="true"
                  className="flex h-5 shrink-0 items-center justify-center text-brand-soft xl:h-auto xl:w-5"
                >
                  <ArrowDown className="h-4 w-4 xl:hidden" />
                  <ArrowRight className="hidden h-4 w-4 xl:block" />
                </div>
              ) : null}
            </Fragment>
          );
        })}
      </div>
    </figure>
  );
}
