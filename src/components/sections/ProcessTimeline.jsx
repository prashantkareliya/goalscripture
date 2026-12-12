import { CursorSpotlight } from "@/components/animations/CursorSpotlight";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { PROCESS_STEPS } from "@/data/company";

export function ProcessTimeline() {
  return (
    <section className="py-6 sm:py-10">
      <Container>
        <CursorSpotlight
          tone="sage"
          className="rounded-3xl bg-[var(--bg-pine)] px-5 py-12 text-[#f8faff] sm:rounded-[2.25rem] sm:px-12 sm:py-20"
        >
          <RevealOnScroll variant="up" className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#8ea2ff]">
              How We Work
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              A predictable rhythm from first sketch to production
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#cfd9f7]">
              No black-box sprints. Every week ends with runnable software,
              clear documentation, and open pull requests.
            </p>
          </RevealOnScroll>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <RevealOnScroll
                key={item.step}
                variant="tilt-up"
                delayMs={idx * 110}
              >
                <div className="group flex h-full flex-col justify-between rounded-3xl border border-[#1a2f6b] bg-[#0b1b4a]/90 p-5 transition-all sm:p-6 duration-300 hover:-translate-y-1.5 hover:border-[#6378ff]/70">
                  <div>
                    <div className="flex items-center justify-between gap-3 font-mono text-xs">
                      <span className="text-[#8ea2ff]">{item.step}</span>
                      <span className="whitespace-nowrap rounded-full bg-[#152966] px-2.5 py-0.5 text-[#d4ddfa]">
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-xl font-medium text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#c2cde8]">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-[#1a2f6b] pt-3 font-mono text-[11px] text-[#8ea2ff]">
                    Deliverable: {item.artifact}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </CursorSpotlight>
      </Container>
    </section>
  );
}
