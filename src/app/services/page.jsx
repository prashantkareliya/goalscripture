import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { FaqSection } from "@/components/sections/FaqSection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { TechLogo } from "@/components/ui/TechLogo";
import { SERVICES } from "@/data/services";

export const metadata = {
  title: "Services",
  description:
    "Web application development, mobile apps, cloud and DevOps, application security, AI integration, API development, UI/UX design and testing.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title="Software development services"
        description="We help businesses plan, build and run reliable software. Work with us on a single project or as an ongoing development partner."
      >
        <nav aria-label="Services on this page" className="mt-8 flex flex-wrap gap-2">
          {SERVICES.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
            >
              <Icon name={service.icon} className="h-4 w-4 text-brand" />
              {service.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <section className="bg-surface py-12 sm:py-16">
        <Container className="space-y-8 sm:space-y-10">
          {SERVICES.map((service, idx) => (
            <article
              key={service.slug}
              id={service.slug}
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_18px_40px_-32px_rgba(11,22,56,0.35)]"
            >
              <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white shadow-[0_10px_24px_-12px_rgba(59,76,240,0.9)]">
                      <Icon name={service.icon} className="h-7 w-7" />
                    </span>
                    <span className="text-sm font-semibold tracking-wide text-muted">
                      {String(idx + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="mt-6 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base leading-7 text-body sm:text-[1.05rem] sm:leading-8">
                    {service.description}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark"
                  >
                    Discuss your project
                    <Icon name="arrow" className="h-4 w-4" />
                  </Link>
                </div>

                <div className="rounded-xl bg-surface p-6 lg:col-span-6 lg:self-start sm:p-7">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
                    What’s included
                  </h3>
                  <ul className="mt-5 space-y-4">
                    {service.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-[0.98rem] leading-6 text-ink">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                          <Icon name="tick" className="h-3 w-3" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <TechStack technologies={service.technologies} />
            </article>
          ))}
        </Container>
      </section>

      <div className="border-t border-line">
        <ProcessTimeline />
      </div>
      <div className="border-t border-line">
        <EngagementModels />
      </div>
      <FaqSection />
      <CtaBanner />
    </>
  );
}

function TechTile({ name }) {
  return (
    <li className="flex min-w-0 items-center gap-3 rounded-lg bg-white px-3.5 py-3 text-sm font-medium text-ink ring-1 ring-line transition-shadow hover:shadow-[0_8px_20px_-14px_rgba(11,22,56,0.45)]">
      <TechLogo name={name} className="h-5 w-5" />
      <span className="leading-tight">{name}</span>
    </li>
  );
}

const TILE_GRID = "grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6";

/**
 * Logo tiles for a service's technologies. Accepts a flat list, or an object
 * of groups such as { Frontend: [...], Backend: [...] }.
 */
function TechStack({ technologies }) {
  const groups = Array.isArray(technologies)
    ? [[null, technologies]]
    : Object.entries(technologies);

  return (
    <div className="border-t border-line bg-surface/70 px-6 py-7 sm:px-10 sm:py-8">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
        Technology stack
      </h3>
      <div className="mt-5 space-y-6">
        {groups.map(([group, items]) => (
          <div key={group ?? "all"}>
            {group && (
              <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
                {group}
                <span className="rounded-full bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand">
                  {items.length}
                </span>
              </p>
            )}
            <ul className={TILE_GRID}>
              {items.map((tech) => (
                <TechTile key={tech} name={tech} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
