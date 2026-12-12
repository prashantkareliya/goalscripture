import { Container } from "@/components/layout/Container";

/** Title band used at the top of every inner page. */
export function PageHeader({ eyebrow, title, description, children }) {
  return (
    <section className="border-b border-line bg-surface">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-sm font-semibold text-brand">{eyebrow}</p>
          )}
          <h1 className="mt-2 text-[2rem] font-bold leading-tight tracking-tight text-ink sm:text-5xl sm:leading-[1.1]">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-base leading-7 text-body sm:text-lg sm:leading-8">
              {description}
            </p>
          )}
          {children}
        </div>
      </Container>
    </section>
  );
}
