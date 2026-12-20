import SplashLoader from "@/components/SplashLoader";
import HeaderNav from "@/components/HeaderNav";
import HeroSection from "@/components/HeroSection";
import AboutAndStack, { ToolRibbon } from "@/components/AboutAndStack";
import ProjectsSection from "@/components/ProjectsSection";
import OpenSourceSection from "@/components/OpenSourceSection";
import StatementBand from "@/components/StatementBand";
import BentoCapabilities from "@/components/BentoCapabilities";
import DevQuoteStrip from "@/components/DevQuoteStrip";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <>
      <SplashLoader />
      <HeaderNav />
      <main>
        {/* 1. Hook — What I build in 3 seconds */}
        <HeroSection />
        {/* 2. Who I Am — Portrait, plain-English bio, stack tabs & hobby */}
        <AboutAndStack />
        {/* 3. Full Stack Inventory — Directly beneath About */}
        <ToolRibbon />
        {/* 4. Proof First — Real shipped builds */}
        <ProjectsSection />
        {/* 5. External Proof — Public PRs reviewed & merged by other teams */}
        <OpenSourceSection />
        {/* 6. Track Record — Ascending production career arc */}
        <StatementBand />
        {/* 7. Under the Hood — 4 architecture surfaces behind the work above */}
        <BentoCapabilities />
        {/* 8. Breather — Light auto-cycling engineering humor */}
        <DevQuoteStrip />
      </main>
      <ContactFooter />
    </>
  );
}
