import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { COMPANY_INFO } from "@/data/company";
import { PROJECTS } from "@/data/projects";
import { SERVICES } from "@/data/services";

const billji = PROJECTS.find((project) => project.slug === "billji");
const { desktop, mobile } = billji.details.screenshots;

// Facts only: everything here can be checked against the rest of the site.
const FACTS = [
  { value: String(COMPANY_INFO.founded), label: "Founded in Ahmedabad" },
  { value: `${PROJECTS.length}`, label: "Projects in our portfolio" },
  { value: `${SERVICES.length}`, label: "Core services" },
  { value: "100%", label: "Code ownership for clients" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* Background: faint grid and two soft brand glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand/30 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 right-0 h-[26rem] w-[26rem] rounded-full bg-brand/25 blur-[120px]"
      />

      <Container className="relative grid gap-14 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-24 lg:pt-24">
        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] font-medium text-white/85">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-light" />
            Software development company in Ahmedabad
          </p>
          <h1 className="mt-6 text-[2.25rem] font-bold leading-[1.12] tracking-tight sm:text-5xl sm:leading-[1.08] lg:text-[3.5rem]">
            We build <span className="text-brand-light">web, mobile</span> and{" "}
            <span className="text-brand-light">cloud</span> software for
            growing businesses
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
            From restaurant systems to e-learning platforms and Flutter apps,{" "}
            {COMPANY_INFO.name} plans, designs, builds and supports custom
            software for companies in India and abroad.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" variant="light" size="lg">
              Get a free consultation
              <Icon name="arrow" className="h-4 w-4" />
            </Button>
            <Button href="/portfolio" variant="ghostLight" size="lg">
              See our work
            </Button>
          </div>
        </div>

        {/* Real work: BillJi, our own product */}
        <div className="relative lg:col-span-6 lg:pl-6">
          <div className="relative pb-10 pr-6 sm:pb-14 sm:pr-10">
            <figure className="overflow-hidden rounded-xl bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
              <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-2.5">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-line" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line" />
                </span>
                <span className="min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-xs text-muted ring-1 ring-line">
                  bill-ji.com
                </span>
              </div>
              <Image
                src={desktop.src}
                width={desktop.width}
                height={desktop.height}
                alt={desktop.alt}
                sizes="(min-width: 1024px) 540px, 92vw"
                loading="eager"
                className="h-auto w-full"
              />
            </figure>
            <div className="absolute bottom-0 right-0 w-[26%] max-w-40 overflow-hidden rounded-[1.4rem] border-[5px] border-navy-light bg-navy-light shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)]">
              <Image
                src={mobile.src}
                width={mobile.width}
                height={mobile.height}
                alt={mobile.alt}
                sizes="160px"
                className="aspect-[9/17] h-auto w-full rounded-[1rem] object-cover object-top"
              />
            </div>
            <Link
              href="/portfolio"
              className="absolute -bottom-1 left-4 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-navy shadow-lg transition-colors hover:bg-brand-soft sm:left-6"
            >
              <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] text-white">
                Our product
              </span>
              BillJi restaurant system
              <Icon name="arrow" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </Container>

      {/* Fact strip */}
      <div className="relative border-t border-white/10 bg-white/[0.03]">
        <Container>
          <dl className="grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
            {FACTS.map((fact, idx) => (
              <div
                key={fact.label}
                className={
                  // Value shown above its label; dt stays first for screen readers.
                  "flex flex-col-reverse px-1 py-6 sm:py-7 lg:px-8 lg:first:pl-0 " +
                  (idx < 2 ? "border-b border-white/10 lg:border-b-0" : "")
                }
              >
                <dt className="mt-1 text-sm text-white/60">{fact.label}</dt>
                <dd className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
