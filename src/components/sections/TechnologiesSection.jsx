import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TECHNOLOGIES } from "@/data/company";

export function TechnologiesSection() {
  return (
    <section className="border-t border-line py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Technology"
          title="Tools we work with"
          description="Established, well-supported technologies that keep your software maintainable for years."
        />

        <dl className="mt-10 divide-y divide-line rounded-xl border border-line sm:mt-12">
          {TECHNOLOGIES.map((group) => (
            <div
              key={group.group}
              className="grid gap-3 px-5 py-5 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-6 sm:px-6"
            >
              <dt className="text-sm font-semibold text-ink">{group.group}</dt>
              <dd className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-body"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
