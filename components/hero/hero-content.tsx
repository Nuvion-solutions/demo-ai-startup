"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { heroText, staggerContainer } from "@/lib/animations";

const COUNTER_TARGET = 47293;
const INCREMENT = 1;

export default function HeroContent() {
  const [count, setCount] = useState(COUNTER_TARGET - 200);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((c) => c + INCREMENT);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 pt-20">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center gap-6 max-w-5xl"
      >
        {/* Version label */}
        <motion.div variants={heroText} className="text-matrix-mid text-xs font-mono tracking-[0.3em] uppercase">
          [ NEXUS v2.0 INITIALIZED — SYSTEM READY ]
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={heroText}
          className="text-6xl md:text-8xl lg:text-9xl font-mono font-bold tracking-tight leading-none glow-text flicker"
        >
          WE BUILD
          <br />
          <span className="glow-text-xl">THE BUILDERS</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={heroText}
          className="text-matrix-mid text-lg md:text-xl font-mono max-w-2xl leading-relaxed"
        >
          Autonomous AI agents that design, train, and deploy other AI systems.
          <br />
          <span className="text-matrix-green">Zero code.</span>{" "}
          <span className="text-matrix-green">Infinite scale.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div variants={heroText} className="flex flex-col sm:flex-row gap-4 mt-2">
          <a
            href="#demo"
            className="px-8 py-3 font-mono font-semibold text-sm tracking-widest text-black uppercase border border-matrix-green bg-matrix-green hover:bg-transparent hover:text-matrix-green transition-all duration-300 glow-border"
          >
            BUILD YOUR AGENT
          </a>
          <a
            href="#how-it-works"
            className="px-8 py-3 font-mono font-semibold text-sm tracking-widest text-matrix-green uppercase border border-matrix-green hover:bg-matrix-green hover:text-black transition-all duration-300 glow-border"
          >
            WATCH DEMO
          </a>
        </motion.div>

        {/* Live counter */}
        <motion.div
          variants={heroText}
          className="flex items-center gap-3 text-matrix-dim text-xs font-mono tracking-widest uppercase"
        >
          <span className="w-2 h-2 rounded-full bg-matrix-green pulse-green inline-block" />
          AGENTS DEPLOYED:{" "}
          <span className="text-matrix-green glow-text-sm tabular-nums">
            {count.toLocaleString()}
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase"
      >
        <span className="blink text-matrix-green text-lg">▼</span>
        SCROLL TO INITIALIZE
      </motion.div>
    </div>
  );
}
