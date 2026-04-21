"use client";

import { motion } from "framer-motion";
import TerminalText from "@/components/effects/terminal-text";
import DigitalRain from "@/components/effects/digital-rain";
import { slideInLeft, slideInRight } from "@/lib/animations";

const terminalLines = [
  { text: "$ nexus init --project production", color: "#00FF41", delay: 400 },
  { text: "▸ Connecting to NEXUS substrate...", color: "#00CC33", delay: 300 },
  { text: "▸ Validating API credentials... ✓", color: "#00CC33", delay: 200 },
  { text: "$ nexus agent create --type automation \\", color: "#00FF41", delay: 500 },
  { text: '    --name "order-fulfillment" \\', color: "#00CC33", delay: 200 },
  { text: '    --industry ecommerce', color: "#00CC33", delay: 200 },
  { text: "▸ Initializing neural substrate...", color: "#1F5C1F", delay: 400 },
  { text: "▸ Mapping capability graph... [████████] 100%", color: "#1F5C1F", delay: 600 },
  { text: "▸ Training on domain corpus... [████████] 100%", color: "#1F5C1F", delay: 800 },
  { text: "▸ Running safety evals... PASSED", color: "#00CC33", delay: 400 },
  { text: "▸ Compiling deployment artifact...", color: "#00CC33", delay: 300 },
  { text: "✓ HERALD-7 deployed successfully", color: "#00FF41", delay: 400 },
  { text: "✓ Endpoint: nexus.io/agents/herald-7", color: "#00FF41", delay: 200 },
  { text: "✓ Status: ACTIVE — 0 tasks queued", color: "#00FF41", delay: 200 },
  { text: "", delay: 2000 },
];

export default function WhatIsNexus() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      <DigitalRain opacity={0.06} className="z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Terminal */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            <div
              className="bg-surface-2 border border-matrix-dark rounded-none p-6 font-mono text-sm"
              style={{ boxShadow: "0 0 30px rgba(0,255,65,0.1)" }}
            >
              {/* Terminal header */}
              <div className="flex items-center gap-2 mb-4 pb-4 border-b border-matrix-dark">
                <span className="w-3 h-3 rounded-full bg-matrix-dark border border-matrix-muted" />
                <span className="w-3 h-3 rounded-full bg-matrix-dark border border-matrix-muted" />
                <span className="w-3 h-3 rounded-full bg-matrix-green pulse-green" />
                <span className="text-matrix-dim text-xs ml-2 tracking-widest">NEXUS CLI v2.0.4</span>
              </div>

              <TerminalText
                lines={terminalLines}
                loop
                typingSpeed={25}
                className="h-72 overflow-hidden"
              />
            </div>
          </motion.div>

          {/* Explanation */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase">
              — WHAT IS NEXUS
            </div>
            <h2 className="text-4xl md:text-5xl font-mono font-bold text-matrix-green leading-tight">
              AI that builds
              <br />
              <span className="glow-text">other AI.</span>
            </h2>
            <p className="text-matrix-mid font-mono text-base leading-relaxed">
              Traditional software development takes months. NEXUS collapses that to minutes.
              Describe what you need in plain English. Our meta-AI synthesizes a specialized
              agent tailored to your domain, trained on your industry, and ready to deploy
              into your stack immediately.
            </p>
            <p className="text-matrix-dim font-mono text-sm leading-relaxed">
              No machine learning expertise required. No model training. No infrastructure
              management. NEXUS handles the full agent lifecycle — from initial synthesis
              through continuous improvement as it processes real workloads.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                ["Zero code required", "Describe in plain English"],
                ["Production-ready", "Deploy in under 10 minutes"],
                ["Self-improving", "Gets smarter with every task"],
                ["Fully auditable", "Every decision explained"],
              ].map(([title, desc]) => (
                <div key={title} className="border-l-2 border-matrix-green pl-4">
                  <div className="text-matrix-green text-xs font-mono font-semibold uppercase tracking-wider">
                    {title}
                  </div>
                  <div className="text-matrix-dim text-xs font-mono mt-1">{desc}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
