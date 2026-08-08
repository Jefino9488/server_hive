import { Hero } from "./components/Hero";
import { TrustStrip } from "./components/TrustStrip";
import { PlatformEcosystem } from "./components/PlatformEcosystem";
import { BentoGrid } from "./components/BentoGrid";
import { Workflow } from "./components/Workflow";
import { WhyServerHive } from "./components/WhyServerHive";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <PlatformEcosystem />
      <BentoGrid />
      <Workflow />
      <WhyServerHive />
    </>
  );
}
