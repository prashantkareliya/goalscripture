import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { HeroSection } from "@/components/sections/HeroSection";
import { MetricsSection } from "@/components/sections/MetricsSection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TechMarquee />
      <MetricsSection />
      <ServicesShowcase />
      <ProcessTimeline />
      <CaseStudiesSection />
      <TestimonialsSection />
      <CtaBanner />
    </>
  );
}
