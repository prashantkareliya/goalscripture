import Link from "next/link";
import { cn } from "@/lib/cn";

const VARIANT_CLASSES = {
  primary: "bg-brand text-white shadow-sm hover:bg-brand-dark",
  outline:
    "border border-line bg-white text-ink hover:border-brand hover:text-brand",
  light: "bg-white text-navy hover:bg-brand-soft",
  ghostLight:
    "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
};

const SIZE_CLASSES = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.95rem]",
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
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if (href !== undefined) {
    const external = /^(mailto:|tel:|https?:)/.test(href);
    if (external) {
      return (
        <a href={href} className={classes} {...rest}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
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
