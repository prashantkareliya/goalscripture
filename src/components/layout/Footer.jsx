import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { COMPANY_INFO } from "@/data/company";
import { FOOTER_COLUMNS } from "@/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();
  const years =
    year > COMPANY_INFO.founded ? `${COMPANY_INFO.founded}–${year}` : year;

  return (
    <footer className="bg-navy text-white/70">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-8">
          <div className="col-span-2 md:col-span-6 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex rounded-lg bg-white px-3.5 py-2.5"
            >
              <img
                src="/images/logos/logo-horizontal.png"
                alt={COMPANY_INFO.name}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6">
              Software development company in Ahmedabad, building web
              applications, mobile apps and cloud solutions for businesses in
              India and abroad.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col, idx) => (
            <div
              key={col.title}
              // The services column holds longer labels, so it gets more room.
              className={idx === 0 ? "md:col-span-3 lg:col-span-2" : "md:col-span-3"}
            >
              <h3 className="text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-12 lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <address className="mt-4 space-y-3 text-sm not-italic">
              <a
                href={`tel:${COMPANY_INFO.phoneHref}`}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Icon name="phone" className="h-4 w-4 text-white/50" />
                {COMPANY_INFO.phone}
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-3 break-all transition-colors hover:text-white"
              >
                <Icon name="mail" className="h-4 w-4 text-white/50" />
                {COMPANY_INFO.email}
              </a>
              <p className="flex gap-3 leading-5">
                <Icon name="pin" className="mt-0.5 h-4 w-4 text-white/50" />
                <span>
                  {COMPANY_INFO.address.map((line) => (
                    <span key={line} className="block whitespace-nowrap">
                      {line}
                    </span>
                  ))}
                </span>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-sm">
          <p>
            © {years} {COMPANY_INFO.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
