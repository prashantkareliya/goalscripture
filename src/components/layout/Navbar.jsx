"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { COMPANY_INFO } from "@/data/company";
import { NAV_ITEMS } from "@/data/navigation";
import { SERVICES } from "@/data/services";
import { cn } from "@/lib/cn";

function isActive(pathname, href) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape, or once the viewport grows to desktop size.
  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setMobileOpen(false);
    const onKey = (event) => event.key === "Escape" && close();
    const onChange = (event) => event.matches && close();
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Contact strip, tablet and up */}
      <div className="hidden bg-navy text-[13px] text-white/80 sm:block">
        <Container className="flex h-10 items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${COMPANY_INFO.phoneHref}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Icon name="phone" className="h-4 w-4" />
              {COMPANY_INFO.phone}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Icon name="mail" className="h-4 w-4" />
              {COMPANY_INFO.email}
            </a>
          </div>
          <p className="hidden items-center gap-2 lg:inline-flex">
            <Icon name="pin" className="h-4 w-4" />
            {COMPANY_INFO.location}
          </p>
        </Container>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-shadow duration-200",
          scrolled
            ? "border-line shadow-[0_1px_12px_rgba(11,22,56,0.06)]"
            : "border-line/70"
        )}
      >
        {/* relative: the services drop-down is positioned against this container */}
        <Container className="relative flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <img
              src="/images/logos/logo-horizontal.png"
              alt={COMPANY_INFO.name}
              className="h-8 w-auto object-contain lg:h-9"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden gap-1 self-stretch md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.href);
              const link = (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative flex items-center gap-1 px-3.5 text-[0.95rem] font-medium transition-colors",
                    active ? "text-brand" : "text-ink hover:text-brand"
                  )}
                >
                  {item.label}
                  {item.menu && (
                    <Icon
                      name="chevronDown"
                      className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                    />
                  )}
                  {active && (
                    <span className="absolute inset-x-3.5 -bottom-px h-0.5 bg-brand" />
                  )}
                </Link>
              );
              if (!item.menu) return link;
              // Opens on hover or when keyboard focus enters it (no JS needed).
              return (
                <div key={item.href} className="group flex">
                  {link}
                  <ServicesMenu />
                </div>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Button href="/contact" size="sm">
              Get a quote
            </Button>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line text-ink md:hidden"
          >
            <span className="sr-only">Menu</span>
            <div className="flex w-[18px] flex-col gap-[5px]">
              <span
                className={cn(
                  "h-0.5 w-full rounded bg-current transition-transform duration-200",
                  mobileOpen && "translate-y-[7px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-full rounded bg-current transition-opacity duration-200",
                  mobileOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-full rounded bg-current transition-transform duration-200",
                  mobileOpen && "-translate-y-[7px] -rotate-45"
                )}
              />
            </div>
          </button>
        </Container>

        <div
          id="mobile-navigation"
          inert={!mobileOpen}
          className={cn(
            "border-t border-line bg-white transition-all duration-200 md:hidden",
            // Cap at the space below the header so the menu stays scrollable
            // on short screens (e.g. phones in landscape).
            mobileOpen
              ? "max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain opacity-100"
              : "max-h-0 overflow-hidden border-t-0 opacity-0"
          )}
        >
          <Container className="flex flex-col py-3">
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.href);
              if (item.menu) {
                return (
                  <div key={item.href} className="border-b border-line">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex-1 py-3.5 text-base font-medium",
                          active ? "text-brand" : "text-ink"
                        )}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        aria-controls="mobile-services"
                        aria-label="Show all services"
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className="flex h-11 w-11 items-center justify-center rounded-lg text-ink"
                      >
                        <Icon
                          name="chevronDown"
                          className={cn(
                            "h-5 w-5 transition-transform duration-200",
                            mobileServicesOpen && "rotate-180"
                          )}
                        />
                      </button>
                    </div>
                    <ul
                      id="mobile-services"
                      hidden={!mobileServicesOpen}
                      className="grid gap-1 pb-3"
                    >
                      {SERVICES.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={`/services#${service.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-[0.95rem] text-body hover:bg-surface"
                          >
                            <Icon name={service.icon} className="h-[18px] w-[18px] text-brand" />
                            {service.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "border-b border-line py-3.5 text-base font-medium last:border-b-0",
                    active ? "text-brand" : "text-ink"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 grid gap-2 pb-2">
              <Button
                href="/contact"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Get a quote
              </Button>
              <Button
                href={`tel:${COMPANY_INFO.phoneHref}`}
                variant="outline"
                className="w-full"
              >
                <Icon name="phone" className="h-4 w-4" />
                Call {COMPANY_INFO.phone}
              </Button>
            </div>
          </Container>
        </div>
      </header>
    </>
  );
}

/** Desktop drop-down listing every service, with a consultation prompt. */
function ServicesMenu() {
  return (
    <div className="invisible absolute inset-x-5 top-full z-50 mx-auto max-w-[52rem] pt-3 opacity-0 sm:inset-x-8 transition-[opacity,visibility] duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
      <div className="grid grid-cols-[1fr_15rem] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_60px_-24px_rgba(11,22,56,0.35)]">
        <ul className="grid grid-cols-2 gap-1 p-4">
          {SERVICES.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services#${service.slug}`}
                onClick={(event) => event.currentTarget.blur()}
                className="group/item flex gap-3 rounded-xl p-3 transition-colors hover:bg-surface"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand transition-colors group-hover/item:bg-brand group-hover/item:text-white">
                  <Icon name={service.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">{service.title}</span>
                  <span className="mt-0.5 line-clamp-2 block text-xs leading-5 text-muted">
                    {service.summary}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-col justify-between bg-navy p-6 text-white">
          <div>
            <p className="text-sm font-semibold text-brand-light">Not sure what you need?</p>
            <p className="mt-2 text-sm leading-6 text-white/70">
              Tell us about your idea and we will suggest the right approach,
              timeline and budget.
            </p>
          </div>
          <Link
            href="/contact"
            onClick={(event) => event.currentTarget.blur()}
            className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-navy transition-colors hover:bg-brand-soft"
          >
            Free consultation
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
