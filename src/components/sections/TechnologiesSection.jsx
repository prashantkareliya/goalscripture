import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { TechLogo } from "@/components/ui/TechLogo";
import { TECHNOLOGIES } from "@/data/company";

function LogoGrid({ items }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
      {items.map((tech) => (
        <li
          key={tech}
          className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-white px-3 py-6 text-center transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[0_16px_32px_-22px_rgba(11,22,56,0.45)]"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface">
            <TechLogo name={tech} className="h-7 w-7" />
          </span>
          <span className="text-sm font-semibold leading-tight text-ink">{tech}</span>
        </li>
      ))}
    </ul>
  );
}

export function TechnologiesSection() {
  const tabs = TECHNOLOGIES.map((group) => ({
    label: group.group,
    panel: <LogoGrid items={group.items} />,
  }));

  return (
    <section className="bg-surface py-16 sm:py-24">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Technology"
          title="Technologies we work with"
          description="Established, well-supported tools that keep your software fast, secure and maintainable for years."
        />
        <div className="mt-10 sm:mt-12">
          <Tabs tabs={tabs} label="Technology categories" />
        </div>
      </Container>
    </section>
  );
}
