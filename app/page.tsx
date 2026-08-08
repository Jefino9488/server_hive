import { Hero } from "./components/Hero";
import { TrustStrip } from "./components/TrustStrip";
import { PlatformEcosystem } from "./components/PlatformEcosystem";
import { Features } from "./components/Features";
import { AospSection } from "./components/AospSection";
import { DashboardPreview } from "./components/DashboardPreview";
import { Workflow } from "./components/Workflow";
import { WhyServerHive } from "./components/WhyServerHive";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <PlatformEcosystem />
      <Features />
      <AospSection />
      <DashboardPreview />
      <Workflow />
      <WhyServerHive />
    </>
  );
}
