import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Heading = "h2",
  className,
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="text-sm font-semibold text-brand">{eyebrow}</p>
      )}
      <Heading className="mt-2 text-[1.75rem] font-bold leading-tight tracking-tight text-ink sm:text-4xl">
        {title}
      </Heading>
      {description && (
        <p className="mt-4 text-base leading-7 text-body sm:text-lg sm:leading-8">
          {description}
        </p>
      )}
    </div>
  );
}
