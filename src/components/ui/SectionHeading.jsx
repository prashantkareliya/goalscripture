import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}) {
  return (
    <RevealOnScroll
      variant="up"
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-clay)]">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.14]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
          {description}
        </p>
      )}
    </RevealOnScroll>
  );
}
