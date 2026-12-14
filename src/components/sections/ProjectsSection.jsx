import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/data/projects";

/** Home page preview of the portfolio. */
export function ProjectsSection() {
  return (
    <section className="border-t border-line py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Our work"
            title="Selected projects"
            description="Web platforms and mobile apps we have built for our own product and for clients in India and abroad."
          />
          <Button href="/portfolio" variant="outline" className="self-start md:self-auto">
            View all projects
            <Icon name="arrow" className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.slice(0, 3).map((project, idx) => (
            <RevealOnScroll key={project.slug} delayMs={idx * 60}>
              <ProjectCard project={project} />
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
