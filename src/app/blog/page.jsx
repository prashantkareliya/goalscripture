import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { TiltCard3D } from "@/components/animations/TiltCard3D";
import { Container } from "@/components/layout/Container";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { BLOG_POSTS } from "@/data/blog";

export const metadata = {
  title: "Journal",
  description: "Engineering notes on React, Next.js architecture, and calm software.",
};

export default function BlogPage() {
  return (
    <>
      <section className="py-10 sm:py-20">
        <Container>
          <RevealOnScroll variant="up" className="max-w-2xl">
            <Badge tone="sand">Engineering Journal</Badge>
            <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-5xl">
              Field notes from our product teams
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Practical essays on React architecture, GPU-friendly motion, and
              building reliable systems without unnecessary complexity.
            </p>
          </RevealOnScroll>

          <div className="mt-8 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2">
            {BLOG_POSTS.map((post, idx) => (
              <RevealOnScroll key={post.id} variant="up" delayMs={idx * 90}>
                <TiltCard3D maxTiltDeg={5} className="h-full">
                  <Card className="flex h-full flex-col justify-between hover:border-[var(--accent-forest)]/45">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge tone={idx % 2 === 0 ? "sage" : "clay"}>
                          {post.category}
                        </Badge>
                        <span className="font-mono text-xs text-[var(--ink-muted)]">
                          {post.readTime}
                        </span>
                      </div>
                      <h2 className="mt-5 font-serif text-xl font-medium sm:text-2xl text-[var(--ink-primary)]">
                        {post.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[var(--border-warm)] pt-4 text-xs text-[var(--ink-muted)]">
                      <span className="font-medium text-[var(--ink-primary)]">
                        {post.author}
                      </span>
                      <span className="font-mono">{post.publishedAt}</span>
                    </div>
                  </Card>
                </TiltCard3D>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
