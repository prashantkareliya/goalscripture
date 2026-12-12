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
    <section className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20">
      <div
        aria-hidden="true"
        className="animate-morph-float pointer-events-none absolute -right-24 -top-20 h-96 w-96 bg-[#e9eeff]/90 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="animate-morph-float pointer-events-none absolute -left-28 bottom-0 h-80 w-80 bg-[#f0f3ff]/85 blur-2xl"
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
              <h1 className="mt-6 font-serif text-4xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.09]">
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
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton strength={16}>
                  <Button href="/contact" size="lg">
                    Book a Discovery Call
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Button>
                </MagneticButton>
                <Button href="/portfolio" variant="outline" size="lg">
                  Explore Case Studies
                </Button>
              </div>
            </RevealOnScroll>
          </div>

          <div className="lg:col-span-5">
            <ParallaxLayer speed={-0.06} rotateDeg={1.5}>
              <RevealOnScroll variant="scale-rotate" delayMs={180}>
                <TiltCard3D maxTiltDeg={8}>
                  <div className="rounded-[2rem] border border-[var(--border-warm)] bg-[var(--bg-elevated)] p-7 shadow-[0_24px_60px_-24px_rgba(30,36,33,0.22)]">
                    <div className="flex items-center justify-between border-b border-[var(--border-warm)] pb-4">
                      <div className="flex items-center gap-2.5">
                        <img
                          src="/images/logos/logo-badge.png"
                          alt="GoalScripture Technologies Emblem"
                          className="h-8 w-8 object-contain"
                        />
                        <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                          IT Delivery Overview
                        </span>
                      </div>
                      <span className="rounded-full bg-[var(--accent-mist)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-forest)]">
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

                      <div className="flex items-center justify-between rounded-2xl bg-[var(--bg-pine)] px-4 py-3.5 text-white">
                        <div>
                          <p className="font-mono text-[11px] text-[#8ea2ff]">
                            MANAGED IT & SLA SUPPORT
                          </p>
                          <p className="text-sm font-medium">
                            24/7 monitoring & rapid response
                          </p>
                        </div>
                        <span className="animate-float-gentle rounded-xl bg-[#112257] px-3 py-1.5 font-mono text-xs text-[#a5b5ff]">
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
