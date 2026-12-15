import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/data/projects";

export const metadata = {
  title: "Portfolio",
  description:
    "Projects by GoalScripture Technologies: BillJi, our restaurant operating system, plus Front-tier, TidyPigeon, Noble Hands and more. Web platforms built with Next.js and React, and mobile apps built with Flutter.",
};

const featured = PROJECTS.filter((project) => project.details);
const clientProjects = PROJECTS.filter((project) => project.relationship === "client");

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Our work"
        description="A selection of web platforms and mobile apps we have built, including our own product, BillJi, and projects for clients in India, the UK, Romania and beyond."
      />

      <section className="pt-12 sm:pt-16">
        <Container className="space-y-8">
          {featured.map((project) => (
            <FeaturedProject key={project.slug} project={project} />
          ))}
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Client work"
            title="Client projects"
            description="Apps and platforms we have built or contributed to for businesses in India and abroad."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {clientProjects.map((project, idx) => (
              <RevealOnScroll key={project.slug} delayMs={(idx % 3) * 60}>
                <ProjectCard id={project.slug} project={project} />
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
