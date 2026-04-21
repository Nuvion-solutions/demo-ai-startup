"use client";

import dynamic from "next/dynamic";
import DigitalRain from "@/components/effects/digital-rain";
import HeroContent from "./hero-content";

const Hero3D = dynamic(() => import("./hero-3d"), {
  ssr: false,
  loading: () => null,
});

export default function Hero() {
  return (
    <section className="relative w-full h-screen bg-black overflow-hidden">
      {/* Digital rain background */}
      <DigitalRain opacity={0.12} />

      {/* Three.js neural network */}
      <Hero3D />

      {/* Content overlay */}
      <HeroContent />
    </section>
  );
}
