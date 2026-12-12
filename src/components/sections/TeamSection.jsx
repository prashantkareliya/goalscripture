import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { TiltCard3D } from "@/components/animations/TiltCard3D";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TEAM_MEMBERS } from "@/data/team";
import { cn } from "@/lib/cn";

const AVATAR_TONES = {
  forest: "bg-[var(--accent-forest)] text-[#faf8f4]",
  clay: "bg-[var(--accent-clay)] text-[#faf8f4]",
  pine: "bg-[var(--bg-pine)] text-[#e2ece5]",
};

export function TeamSection() {
  return (
    <section className="py-14 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Leadership"
          title="Senior builders you work with directly"
          description="You never get handed off to a junior bench after signing. The architects who scope your system are the ones shipping it."
        />

        <div className="mt-8 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, idx) => (
            <RevealOnScroll
              key={member.id}
              variant="tilt-up"
              delayMs={idx * 90}
            >
              <TiltCard3D maxTiltDeg={6} className="h-full">
                <Card className="flex h-full flex-col justify-between">
                  <div>
                    <div
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-2xl font-serif text-base font-medium",
                        AVATAR_TONES[member.tone]
                      )}
                    >
                      {member.initials}
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-medium text-[var(--ink-primary)]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[var(--accent-forest)]">
                      {member.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {member.bio}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-[var(--border-warm)] pt-3 font-mono text-[11px] text-[var(--ink-muted)]">
                    {member.specialty}
                  </p>
                </Card>
              </TiltCard3D>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
