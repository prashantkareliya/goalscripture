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
  chevronDown: <path d="M6 9.5l6 6 6-6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  // Industries
  restaurant: (
    <>
      <path d="M6 3v8a2 2 0 0 0 2 2v8M10 3v8a2 2 0 0 1-2 2" />
      <path d="M17.5 21V3c-2.2 1.2-3.5 3.6-3.5 6.5V14h3.5" />
    </>
  ),
  education: (
    <>
      <path d="M2.5 9L12 4.5 21.5 9 12 13.5 2.5 9z" />
      <path d="M6.5 11v4.75c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3V11M21.5 9v5.5" />
    </>
  ),
  health: (
    <>
      <path d="M12 20s-7.5-4.4-7.5-10A4.25 4.25 0 0 1 12 7.4 4.25 4.25 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z" />
      <path d="M8 12h2l1.25-2 1.5 4 1.25-2h2" />
    </>
  ),
  retail: (
    <>
      <path d="M5 8h14l-1 12.25H6L5 8z" />
      <path d="M9 10.5V6.5a3 3 0 0 1 6 0v4" />
    </>
  ),
  media: (
    <>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="M7.5 4.5L16 8" />
      <circle cx="15.5" cy="14" r="2.75" />
      <path d="M6.5 12h3M6.5 15.5h3" />
    </>
  ),
  apps: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <path d="M16.75 13.5v6.5M13.5 16.75H20" />
    </>
  ),
  // Engagement models
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8.5" r="3.25" />
      <path d="M3 19.5c.6-3 3-4.75 6-4.75s5.4 1.75 6 4.75" />
      <path d="M15.5 5.6a3.25 3.25 0 0 1 0 5.8M17.5 14.9c1.75.6 3 2.1 3.5 4.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.75" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4.5 19.5l1.1-3.6A8.25 8.25 0 1 1 8.4 18.6l-3.9.9z" />
      <path d="M9.25 8.75c.1 2.9 3.1 5.9 6 6l1-1.25-1.9-1-1 .75a4.5 4.5 0 0 1-2.6-2.6l.75-1-1-1.9-1.25 1z" />
    </>
  ),
  external: (
    <>
      <path d="M14 4.5h5.5V10" />
      <path d="M19.5 4.5L11 13" />
      <path d="M17.5 13.5v4.75a1.25 1.25 0 0 1-1.25 1.25H5.75a1.25 1.25 0 0 1-1.25-1.25V7.75A1.25 1.25 0 0 1 5.75 6.5h4.75" />
    </>
  ),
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
