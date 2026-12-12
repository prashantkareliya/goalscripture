import { CtaBanner } from "@/components/sections/CtaBanner";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ReasonsSection } from "@/components/sections/ReasonsSection";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <ReasonsSection />
      <ProcessTimeline />
      <TechnologiesSection />
      <CtaBanner />
    </>
  );
}
