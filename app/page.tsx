import Hero from "@/components/hero/hero";
import Stats from "@/components/sections/stats";
import WhatIsNexus from "@/components/sections/what-is-nexus";
import AgentsPreview from "@/components/sections/agents-preview";
import HowItWorks from "@/components/sections/how-it-works";
import LiveDemo from "@/components/sections/live-demo";
import Testimonials from "@/components/sections/testimonials";
import Pricing from "@/components/sections/pricing";
import WaitlistCTA from "@/components/sections/waitlist-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <WhatIsNexus />
      <AgentsPreview />
      <HowItWorks />
      <LiveDemo />
      <Testimonials />
      <Pricing />
      <WaitlistCTA />
    </>
  );
}
