import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { INDUSTRIES } from "@/data/company";
import { PROJECTS } from "@/data/projects";

const projectName = (slug) =>
  PROJECTS.find((project) => project.slug === slug)?.name.replace(/\s*\(.*\)$/, "");

export function IndustriesSection() {
  return (
    <section className="bg-navy py-16 text-white sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-brand-light">Industries</p>
          <h2 className="mt-2 text-[1.75rem] font-bold leading-tight tracking-tight sm:text-4xl">
            Industries we serve
          </h2>
          <p className="mt-4 text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
            We have delivered software for businesses in these sectors, and we
            bring that experience to every new project.
          </p>
        </div>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, idx) => (
            <RevealOnScroll
              key={industry.title}
              as="li"
              delayMs={(idx % 3) * 60}
              className="group bg-navy p-6 transition-colors duration-200 hover:bg-navy-light sm:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-brand-light ring-1 ring-white/10 transition-colors group-hover:bg-brand group-hover:text-white">
                <Icon name={industry.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{industry.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-7 text-white/65">{industry.body}</p>
              <p className="mt-4 text-sm text-white/50">
                Our work:{" "}
                <span className="font-medium text-white/85">
                  {industry.projects.map(projectName).join(", ")}
                </span>
              </p>
            </RevealOnScroll>
          ))}
        </ul>
      </Container>
    </section>
  );
}
