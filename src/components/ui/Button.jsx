import Link from "next/link";
import { cn } from "@/lib/cn";

const VARIANT_CLASSES = {
  primary:
    "bg-[var(--accent-forest)] text-[#FAF8F4] hover:bg-[var(--accent-forest-hover)] shadow-sm hover:shadow-md",
  secondary:
    "bg-[var(--accent-clay)] text-[#FAF8F4] hover:brightness-95 shadow-sm",
  outline:
    "border border-[var(--border-warm)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-forest)] hover:bg-[var(--accent-mist)]/40",
  ghost:
    "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]",
};

const SIZE_CLASSES = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  href,
  ...rest
}) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-forest)]",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if (href !== undefined) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button {...rest} className={classes}>
      {children}
    </button>
  );
}
