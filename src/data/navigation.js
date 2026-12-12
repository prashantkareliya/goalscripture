import { SERVICES } from "@/data/services";

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our services", href: "/services" },
      { label: "How we work", href: "/services#process" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: SERVICES.slice(0, 5).map((service) => ({
      label: service.title,
      href: `/services#${service.slug}`,
    })),
  },
];
