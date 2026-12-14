import { SERVICES } from "@/data/services";

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  // `menu` adds a drop-down listing every service.
  { label: "Services", href: "/services", menu: "services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our services", href: "/services" },
      { label: "Portfolio", href: "/portfolio" },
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
