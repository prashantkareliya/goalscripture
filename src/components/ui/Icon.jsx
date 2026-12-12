import { cn } from "@/lib/cn";

// Simple 24×24 line icons, drawn with a 1.75 stroke.
const PATHS = {
  code: (
    <>
      <path d="M8 7l-5 5 5 5" />
      <path d="M16 7l5 5-5 5" />
      <path d="M13.5 4.5l-3 15" />
    </>
  ),
  mobile: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18h3" />
    </>
  ),
  cloud: (
    <path d="M7 18.5a4.5 4.5 0 0 1-.55-8.97 6 6 0 0 1 11.6 1.47A3.75 3.75 0 0 1 17.25 18.5H7z" />
  ),
  shield: (
    <>
      <path d="M12 2.75l7.25 3v5.5c0 4.6-3.05 8.6-7.25 10-4.2-1.4-7.25-5.4-7.25-10v-5.5l7.25-3z" />
      <path d="M8.75 12l2.25 2.25 4.25-4.5" />
    </>
  ),
  sparkle: (
    <>
      <path d="M10 3.5l1.6 4.4a2 2 0 0 0 1.2 1.2l4.4 1.6-4.4 1.6a2 2 0 0 0-1.2 1.2L10 17.9l-1.6-4.4a2 2 0 0 0-1.2-1.2L2.8 10.7l4.4-1.6a2 2 0 0 0 1.2-1.2L10 3.5z" />
      <path d="M18 14.5v6M15 17.5h6" />
    </>
  ),
  plug: (
    <>
      <circle cx="5.5" cy="12" r="2.5" />
      <circle cx="18.5" cy="5.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
      <path d="M7.75 10.9l8.5-4.3M7.75 13.1l8.5 4.3" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.25 12.25l2.5 2.5 5-5.25" />
    </>
  ),
  phone: (
    <path d="M5 3.75h3.2l1.6 4-2 1.25a11 11 0 0 0 5.2 5.2l1.25-2 4 1.6V17a2.25 2.25 0 0 1-2.25 2.25A14.5 14.5 0 0 1 2.75 6 2.25 2.25 0 0 1 5 3.75z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.75-5.6-6.75-11.25a6.75 6.75 0 0 1 13.5 0C18.75 15.4 12 21 12 21z" />
      <circle cx="12" cy="9.75" r="2.5" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  tick: <path d="M5 12.5l4.5 4.5L19 7.5" />,
};

export function Icon({ name, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-5 w-5 shrink-0", className)}
    >
      {PATHS[name]}
    </svg>
  );
}
