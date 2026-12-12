"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { COMPANY_INFO } from "@/data/company";
import { NAV_ITEMS } from "@/data/navigation";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape, or once the viewport grows to desktop size.
  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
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
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-[var(--border-warm)] bg-[var(--bg-canvas)]/88 backdrop-blur-md shadow-[0_6px_24px_-16px_rgba(30,36,33,0.18)]"
          : "bg-transparent"
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-18">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-forest)]"
        >
          <img
            src="/images/logos/logo-horizontal.png"
            alt={COMPANY_INFO.name}
            className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-10"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
                  active
                    ? "bg-[var(--accent-mist)] text-[var(--accent-forest)]"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <MagneticButton strength={14}>
            <Button href="/contact" size="sm" className="whitespace-nowrap">
              Start a Project
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
              >
                →
              </span>
            </Button>
          </MagneticButton>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-warm)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] lg:hidden"
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-4 flex-col gap-1.5">
            <span
              className={cn(
                "h-0.5 w-full bg-current transition-transform duration-300",
                mobileOpen && "translate-y-2 rotate-45"
              )}
            />
            <span
              className={cn(
                "h-0.5 w-full bg-current transition-opacity duration-200",
                mobileOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "h-0.5 w-full bg-current transition-transform duration-300",
                mobileOpen && "-translate-y-2 -rotate-45"
              )}
            />
          </div>
        </button>
      </Container>

      <div
        id="mobile-navigation"
        inert={!mobileOpen}
        className={cn(
          "border-b border-[var(--border-warm)] bg-[var(--bg-canvas)] transition-all duration-300 lg:hidden",
          // Cap at the space below the header so the menu stays scrollable on
          // short screens (e.g. phones in landscape).
          mobileOpen
            ? "max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain opacity-100"
            : "max-h-0 overflow-hidden border-b-0 opacity-0"
        )}
      >
        <Container className="flex flex-col gap-1 py-4">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-2xl px-4 py-3 text-base font-medium transition-colors",
                  active
                    ? "bg-[var(--accent-mist)] text-[var(--accent-forest)]"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2" onClick={() => setMobileOpen(false)}>
            <Button href="/contact" className="w-full">
              Start a Project
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
