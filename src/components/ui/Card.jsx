import { cn } from "@/lib/cn";

export function Card({ children, className }) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-elevated)] p-7 shadow-[0_6px_28px_-14px_rgba(30,36,33,0.12)] transition-colors duration-300",
        className
      )}
    >
      {children}
    </div>
  );
}
