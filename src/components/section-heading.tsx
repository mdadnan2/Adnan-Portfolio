import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  id,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <h2 id={id} className="heading-lg text-balance">
        {title}
      </h2>
      {description ? (
        <p className="body-muted mt-4 text-balance">{description}</p>
      ) : null}
    </div>
  );
}
