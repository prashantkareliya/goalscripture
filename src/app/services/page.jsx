import { Container } from "@/components/layout/Container";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { FaqSection } from "@/components/sections/FaqSection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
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
              className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
            >
              {service.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <section className="py-6 sm:py-10">
        <Container>
          <div className="divide-y divide-line">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                className="grid gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Icon name={service.icon} className="h-6 w-6" />
                  </span>
                  <h2 className="mt-5 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-7 text-body">
                    {service.description}
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-[1.35fr_1fr] lg:col-span-7 lg:gap-6">
                  <div className="rounded-xl border border-line p-5 sm:p-6">
                    <h3 className="text-sm font-semibold text-ink">
                      What’s included
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.includes.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-[0.95rem] leading-6 text-body"
                        >
                          <Icon name="tick" className="mt-0.5 h-5 w-5 text-brand" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
                    <h3 className="text-sm font-semibold text-ink">
                      Technologies
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {service.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-line bg-white px-3 py-1.5 text-sm text-body"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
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
