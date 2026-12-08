import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

export function SectionHeading({
  id,
  title,
  description,
  align = "left",
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <h2 id={id} className={cn("heading-lg text-balance", titleClassName)}>
        {title}
      </h2>
      {description ? (
        <p className={cn("body-muted mt-4 text-balance", descriptionClassName)}>{description}</p>
      ) : null}
    </div>
  );
}
