import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { COMPANY_INFO } from "@/data/company";
import { FOOTER_COLUMNS } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#182a57] bg-[var(--bg-pine)] text-[#e8efff]">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center rounded-2xl bg-white px-4 py-2.5 shadow-sm transition-transform duration-300 hover:scale-[1.02]"
            >
              <img
                src="/images/logos/logo-horizontal.png"
                alt={COMPANY_INFO.name}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#bccae6]">
              {COMPANY_INFO.tagline} We partner with product leaders to design,
              architect, and ship reliable web software.
            </p>
            <address className="mt-5 flex flex-col items-start gap-1.5 font-mono text-xs not-italic text-[#7ba4ff]">
              <span>{COMPANY_INFO.location}</span>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="break-all transition-colors hover:text-white"
              >
                {COMPANY_INFO.email}
              </a>
              <a
                href={`tel:${COMPANY_INFO.phoneHref}`}
                className="whitespace-nowrap transition-colors hover:text-white"
              >
                {COMPANY_INFO.phone}
              </a>
            </address>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:col-span-7 md:justify-items-end">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#7ba4ff]">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block py-0.5 text-sm text-[#d3def5] transition-colors duration-200 hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 sm:mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#182a57] pt-6 text-xs text-[#8ea1cc] sm:flex-row sm:items-center">
          <p>
            © {COMPANY_INFO.founded}–2026 {COMPANY_INFO.name}. All rights
            reserved.
          </p>
          <p className="font-mono">
            Enterprise Software · Cloud Ops · 24/7 Managed Support
          </p>
        </div>
      </Container>
    </footer>
  );
}
