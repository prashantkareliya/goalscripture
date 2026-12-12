import { MagneticButton } from "@/components/animations/MagneticButton";
import { ParallaxLayer } from "@/components/animations/ParallaxLayer";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { TextMorphHeadline } from "@/components/animations/TextMorphHeadline";
import { TiltCard3D } from "@/components/animations/TiltCard3D";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { HERO_MORPH_WORDS } from "@/data/company";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pb-28 sm:pt-20">
      <div
        aria-hidden="true"
        className="animate-morph-float pointer-events-none absolute -right-24 -top-20 h-64 w-64 bg-[#e9eeff]/90 blur-2xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="animate-morph-float pointer-events-none absolute -left-28 bottom-0 h-56 w-56 bg-[#f0f3ff]/85 blur-2xl sm:h-80 sm:w-80"
        style={{ animationDelay: "-5s" }}
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <RevealOnScroll variant="down" delayMs={40}>
              <Badge tone="sage">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[var(--accent-forest)]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-forest)]" />
                </span>
                Enterprise Software, Cloud & IT Consulting
              </Badge>
            </RevealOnScroll>

            <RevealOnScroll variant="up" delayMs={120}>
              <h1 className="mt-6 font-serif text-[2.1rem] leading-[1.12] font-medium tracking-tight text-[var(--ink-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.09]">
                We engineer calm, enduring{" "}
                <span className="block text-[var(--accent-forest)]">
                  <TextMorphHeadline words={HERO_MORPH_WORDS} />
                </span>
              </h1>
            </RevealOnScroll>

            <RevealOnScroll variant="up" delayMs={200}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                GoalScripture Technologies pairs senior software engineering
                with thoughtful product design. No bloated agency layers—just
                clean codebases, tactile interfaces, and dependable cloud
                delivery.
              </p>
            </RevealOnScroll>

            <RevealOnScroll variant="up" delayMs={280}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <MagneticButton strength={16} className="w-full sm:w-auto">
                  <Button href="/contact" size="lg" className="w-full sm:w-auto">
                    Book a Discovery Call
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Button>
                </MagneticButton>
                <Button
                  href="/portfolio"
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Explore Case Studies
                </Button>
              </div>
            </RevealOnScroll>
          </div>

          <div className="mx-auto w-full max-w-xl lg:col-span-5 lg:max-w-none">
            <ParallaxLayer speed={-0.06} rotateDeg={1.5}>
              <RevealOnScroll variant="scale-rotate" delayMs={180}>
                <TiltCard3D maxTiltDeg={8}>
                  <div className="rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-elevated)] p-5 shadow-[0_24px_60px_-24px_rgba(30,36,33,0.22)] sm:rounded-[2rem] sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-[var(--border-warm)] pb-4">
                      <div className="flex items-center gap-2.5">
                        <img
                          src="/images/logos/logo-badge.png"
                          alt="GoalScripture Technologies Emblem"
                          className="h-8 w-8 shrink-0 object-contain"
                        />
                        <span className="whitespace-nowrap font-mono text-xs font-medium text-[var(--ink-muted)]">
                          IT Delivery Overview
                        </span>
                      </div>
                      <span className="whitespace-nowrap rounded-full bg-[var(--accent-mist)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-forest)]">
                        Enterprise Ready
                      </span>
                    </div>

                    <div className="mt-5 space-y-4">
                      <div className="rounded-2xl bg-[var(--bg-surface)] p-4">
                        <p className="font-mono text-xs text-[var(--accent-clay)]">
                          01 / CUSTOM SOFTWARE & APPS
                        </p>
                        <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                          Scalable web portals, mobile apps, and modern APIs
                          built around your workflows.
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[var(--bg-surface)] p-4">
                        <p className="font-mono text-xs text-[var(--accent-forest)]">
                          02 / CLOUD, DEVOPS & SECURITY
                        </p>
                        <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                          Zero-downtime cloud migrations, automated CI/CD, and
                          zero-trust compliance.
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 rounded-2xl bg-[var(--bg-pine)] px-4 py-3.5 text-white">
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] text-[#8ea2ff]">
                            MANAGED IT & SLA SUPPORT
                          </p>
                          <p className="text-sm font-medium">
                            24/7 monitoring & rapid response
                          </p>
                        </div>
                        <span className="animate-float-gentle shrink-0 whitespace-nowrap rounded-xl bg-[#112257] px-3 py-1.5 font-mono text-xs text-[#a5b5ff]">
                          99.98% SLA
                        </span>
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              </RevealOnScroll>
            </ParallaxLayer>
          </div>
        </div>
      </Container>
    </section>
  );
}
