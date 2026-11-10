import { Navbar } from "../../components/landing/Navbar";
import { HeroSection } from "../../components/landing/HeroSection";
import { ProblemSection } from "../../components/landing/ProblemSection";
import { SolutionSection } from "../../components/landing/SolutionSection";
import { AgentLoopSection } from "../../components/landing/AgentLoopSection";
import { DemoMomentSection } from "../../components/landing/DemoMomentSection";
import { BuildSection } from "../../components/landing/BuildSection";
import { DifferentiationSection } from "../../components/landing/DifferentiationSection";
import { ImpactSection } from "../../components/landing/ImpactSection";
import { ClosingSection } from "../../components/landing/ClosingSection";

export default function MarketingLandingPage() {
  return (
    <div className="min-h-screen bg-bg-0 text-text-1 selection:bg-observe selection:text-bg-0 relative">
      <div className="grain-overlay" />
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <AgentLoopSection />
        <DemoMomentSection />
        <BuildSection />
        <DifferentiationSection />
        <ImpactSection />
        <ClosingSection />
      </main>
    </div>
  );
}
