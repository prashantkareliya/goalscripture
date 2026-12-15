import Image from "next/image";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Icon } from "@/components/ui/Icon";

/** Large showcase for a project with `details` (screenshots, features, gallery). */
export function FeaturedProject({ project }) {
  const { name, category, work, platforms, technologies, link, details } = project;
  const { tagline, intro, features, screenshots, gallery } = details;

  return (
    <article
      id={project.slug}
      aria-labelledby={`${project.slug}-title`}
      className="overflow-hidden rounded-2xl border border-line bg-white"
    >
      {/* Overview and screenshots */}
      <div className="grid gap-12 p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14 lg:p-12">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="text-sm font-semibold text-brand">{category}</p>
            <span className="rounded-md bg-navy px-2 py-0.5 text-xs font-semibold text-white">
              Our product
            </span>
          </div>
          <h2
            id={`${project.slug}-title`}
            className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            {name}
          </h2>
          <p className="mt-2 text-lg font-semibold text-ink/80">{tagline}</p>
          {intro.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="mt-4 leading-7 text-body">
              {paragraph}
            </p>
          ))}

          <dl className="mt-7 grid gap-x-6 gap-y-4 border-t border-line pt-6 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-muted">Our work</dt>
              <dd className="mt-1 font-medium text-ink">{work}</dd>
            </div>
            <div>
              <dt className="text-muted">Platform</dt>
              <dd className="mt-1 font-medium text-ink">{platforms.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-muted">Built with</dt>
              <dd className="mt-1 font-medium text-ink">{technologies.join(", ")}</dd>
            </div>
          </dl>

          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            {link.label}
            <Icon name="external" className="h-4 w-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        {/* Desktop screenshot in a browser frame, with the phone view overlapping it */}
        <div className="relative sm:pb-12 sm:pr-8">
          <figure className="overflow-hidden rounded-xl border border-line bg-white shadow-[0_24px_60px_-30px_rgba(11,22,56,0.45)]">
            <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-2.5">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
              </span>
              <span className="min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-xs text-muted ring-1 ring-line">
                {new URL(link.href).hostname}
              </span>
            </div>
            <Image
              src={screenshots.desktop.src}
              width={screenshots.desktop.width}
              height={screenshots.desktop.height}
              alt={screenshots.desktop.alt}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-auto w-full"
            />
          </figure>
          <div className="absolute bottom-0 right-0 hidden w-[24%] max-w-40 overflow-hidden rounded-[1.4rem] border-[5px] border-navy bg-navy shadow-[0_20px_40px_-16px_rgba(11,22,56,0.55)] sm:block">
            <Image
              src={screenshots.mobile.src}
              width={screenshots.mobile.width}
              height={screenshots.mobile.height}
              alt={screenshots.mobile.alt}
              sizes="160px"
              className="aspect-[9/17] h-auto w-full rounded-[1rem] object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="border-t border-line bg-surface p-6 sm:p-10 lg:p-12">
        <h3 className="text-xl font-bold text-ink">What {name} does</h3>
        <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <li key={feature.title} className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                <Icon name="tick" className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="font-semibold text-ink">{feature.title}</p>
                <p className="mt-1 text-sm leading-6 text-body">{feature.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Screen gallery */}
      <div className="border-t border-line p-6 sm:p-10 lg:p-12">
        <h3 className="text-xl font-bold text-ink">Inside {name}</h3>
        <p className="mt-2 text-sm text-body">Select a screen to view it full size.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((shot, idx) => (
            <RevealOnScroll key={shot.src} delayMs={idx * 60} as="figure">
              <a
                href={shot.src}
                target="_blank"
                rel="noopener noreferrer"
                // Match the tile to the screenshot's own edge colour so it blends in.
                style={{ backgroundColor: shot.background }}
                className="group flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl p-3 ring-1 ring-line transition-shadow hover:shadow-[0_12px_32px_-18px_rgba(11,22,56,0.35)] sm:aspect-square"
              >
                <Image
                  src={shot.src}
                  width={shot.width}
                  height={shot.height}
                  alt={shot.alt}
                  sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="sr-only">(opens full size in a new tab)</span>
              </a>
              <figcaption className="mt-3">
                <span className="block text-sm font-semibold text-ink">{shot.title}</span>
                <span className="mt-0.5 block text-sm text-muted">{shot.caption}</span>
              </figcaption>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </article>
  );
}
