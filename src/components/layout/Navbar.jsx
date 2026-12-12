"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { COMPANY_INFO } from "@/data/company";
import { NAV_ITEMS } from "@/data/navigation";
import { cn } from "@/lib/cn";

function isActive(pathname, href) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
            {COMPANY_INFO.location}, Gujarat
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
        <Container className="flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]">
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
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative flex items-center px-3.5 text-[0.95rem] font-medium transition-colors",
                    active ? "text-brand" : "text-ink hover:text-brand"
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-3.5 -bottom-px h-0.5 bg-brand" />
                  )}
                </Link>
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
