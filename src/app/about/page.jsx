import { Container } from "@/components/layout/Container";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ReasonsSection } from "@/components/sections/ReasonsSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY_INFO } from "@/data/company";

export const metadata = {
  title: "About Us",
  description:
    "GoalScripture Technologies is a software development company founded in 2025 in Nikol, Ahmedabad, working with businesses in India and abroad.",
};

const PRINCIPLES = [
  {
    title: "Built to grow with you",
    body: "We plan the architecture before we write code, so your software stays fast and easy to extend as your business grows.",
  },
  {
    title: "Security and testing from the start",
    body: "Access control, automated tests and monitoring are part of every project, not something added at the end.",
  },
  {
    title: "Transparent and accountable",
    body: "You get honest estimates, regular updates and direct answers, including when something changes.",
  },
];

const FACTS = [
  { label: "Founded", value: String(COMPANY_INFO.founded) },
  { label: "Address", value: "Ahmedabad, Gujarat" },
  { label: "Clients", value: "India and international" },
  { label: "Focus", value: "Web, mobile, cloud and AI" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="About GoalScripture Technologies"
        description={`${COMPANY_INFO.name} is a software development company based in Ahmedabad. We build web applications, mobile apps and cloud solutions for businesses in India and around the world.`}
      />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Our story" title="Who we are" />
            <div className="mt-6 space-y-5 text-base leading-8 text-body sm:text-[1.05rem]">
              <p>
                We started GoalScripture Technologies in {COMPANY_INFO.founded}{" "}
                with a simple aim: to give businesses a technology partner
                they can rely on, one that writes clean, well-documented
                software and stays involved after launch.
              </p>
              <p>
                We are a small team of developers and designers, and that is a
                deliberate choice. You work directly with the people building
                your product, decisions are made quickly, and nothing gets lost
                between account managers and engineers.
              </p>
              <p>
                From our office in Nikol, Ahmedabad, we work with clients
                across India and abroad, on fixed-scope projects as well as
                long-term development and support.
              </p>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <dl className="divide-y divide-line rounded-xl border border-line bg-surface">
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-6 px-6 py-4"
                >
                  <dt className="text-sm text-muted">{fact.label}</dt>
                  <dd className="text-right text-sm font-semibold text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </Container>
      </section>

      <section className="border-t border-line py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our principles"
            title="How we approach every project"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3 sm:mt-12">
            {PRINCIPLES.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl border border-line bg-white p-6 sm:p-7"
              >
                <p className="text-sm font-semibold text-brand">0{idx + 1}</p>
                <h3 className="mt-3 text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-7 text-body">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <IndustriesSection />
      <ReasonsSection />
      <CtaBanner />
    </>
  );
}
