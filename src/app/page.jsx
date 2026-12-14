import { CtaBanner } from "@/components/sections/CtaBanner";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ReasonsSection } from "@/components/sections/ReasonsSection";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { TrustStrip } from "@/components/sections/TrustStrip";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <ServicesOverview />
      <ProjectsSection />
      <IndustriesSection />
      <ProcessTimeline />
      <ReasonsSection />
      <EngagementModels />
      <TechnologiesSection />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
