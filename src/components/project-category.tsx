export function ProjectCategory({ category }: { category: string }) {
  const [role, ...context] = category.split(" · ");

  return (
    <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-5 text-zinc-500">
      <span className="chip border-brand-soft bg-transparent px-2 py-0.5 text-brand-soft">{role}</span>
      {context.length > 0 ? <span>· {context.join(" · ")}</span> : null}
    </p>
  );
}
