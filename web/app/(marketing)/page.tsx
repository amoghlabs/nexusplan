import { Navbar } from "../../components/landing/Navbar";
import { StartHereStrip } from "../../components/landing/StartHereStrip";
import { HeroSection } from "../../components/landing/HeroSection";
import { ProblemSection } from "../../components/landing/ProblemSection";
import { SolutionSection } from "../../components/landing/SolutionSection";
import { DemoMomentSection } from "../../components/landing/DemoMomentSection";
import { BuildSection } from "../../components/landing/BuildSection";
import { DifferentiationSection } from "../../components/landing/DifferentiationSection";
import { ImpactSection } from "../../components/landing/ImpactSection";
import { ClosingSection } from "../../components/landing/ClosingSection";
import { BackToTop } from "../../components/landing/BackToTop";

export default function MarketingLandingPage() {
  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-sun selection:text-ink">
      <Navbar />
      <StartHereStrip />
      <div>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <DemoMomentSection />
        <BuildSection />
        <DifferentiationSection />
        <ImpactSection />
        <ClosingSection />
      </div>
      <BackToTop />
    </div>
  );
}
