import { cn } from "@/lib/cn";

const TONE_CLASSES = {
  sage: "bg-[#e9eeff] text-[#364eff] border-[#cdd7ff]",
  clay: "bg-[#f0f3ff] text-[#1b2db3] border-[#d2dbff]",
  sand: "bg-[#f4f6ff] text-[#435070] border-[#dce2f7]",
  pine: "bg-[#071438] text-[#e9eeff] border-[#182c66]",
};

export function Badge({ children, tone = "sage", className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
