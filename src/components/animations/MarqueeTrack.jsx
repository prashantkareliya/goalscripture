import { cn } from "@/lib/cn";

export function MarqueeTrack({ items, className }) {
  const doubled = [...items, ...items];

  return (
    <div
      className={cn(
        "relative overflow-hidden select-none [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className
      )}
    >
      <div className="animate-marquee flex w-max gap-4 py-2">
        {doubled.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-elevated)] px-4 py-2 font-mono text-xs tracking-wide text-[var(--ink-secondary)] shadow-xs transition-transform duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-forest)] hover:text-[var(--ink-primary)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-forest)]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
