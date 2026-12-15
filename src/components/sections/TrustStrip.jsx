import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PROJECTS } from "@/data/projects";

/** A row of products we have built, in place of a client-logo strip. */
export function TrustStrip() {
  return (
    <section aria-label="Products we have built" className="border-b border-line bg-white">
      <Container className="flex flex-col gap-5 py-8 lg:flex-row lg:items-center lg:gap-10">
        <p className="shrink-0 text-sm font-semibold text-muted lg:max-w-[11rem]">
          Products and apps we have built
        </p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {PROJECTS.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/portfolio#${project.slug}`}
                className="text-lg font-bold tracking-tight text-ink/55 transition-colors hover:text-brand"
              >
                {project.name.replace(/\s*\(.*\)$/, "")}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
