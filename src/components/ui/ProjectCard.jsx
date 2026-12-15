import { Icon } from "@/components/ui/Icon";

export function ProjectCard({ project, headingLevel: Heading = "h3", id }) {
  const { name, relationship, category, description, work, platforms, technologies, link } =
    project;

  return (
    <article id={id} className="flex h-full flex-col rounded-xl border border-line bg-white p-6 sm:p-7">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="text-sm font-semibold text-brand">{category}</p>
        {relationship === "product" && (
          <span className="rounded-md bg-navy px-2 py-0.5 text-xs font-semibold text-white">
            Our product
          </span>
        )}
      </div>

      <Heading className="mt-3 text-xl font-bold leading-snug text-ink">{name}</Heading>
      <p className="mt-3 flex-1 text-[0.95rem] leading-7 text-body">{description}</p>

      <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
        <div className="flex gap-3">
          <dt className="w-24 shrink-0 text-muted">Our work</dt>
          <dd className="font-medium text-ink">{work}</dd>
        </div>
        <div className="flex gap-3">
          <dt className="w-24 shrink-0 text-muted">Platform</dt>
          <dd className="font-medium text-ink">{platforms.join(", ")}</dd>
        </div>
        {technologies.length > 0 && (
          <div className="flex gap-3">
            <dt className="w-24 shrink-0 text-muted">Built with</dt>
            <dd className="flex flex-wrap gap-1.5">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-surface px-2 py-0.5 text-xs font-medium text-ink ring-1 ring-line"
                >
                  {tech}
                </span>
              ))}
            </dd>
          </div>
        )}
      </dl>

      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand hover:text-brand-dark"
      >
        {link.label}
        <Icon name="external" className="h-4 w-4" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </article>
  );
}
