"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp, drawLine } from "@/lib/animations";

const steps = [
  {
    number: "01",
    title: "DESCRIBE",
    icon: "◈",
    description:
      "Tell NEXUS what you need in plain English. Industry, use case, constraints. No technical specs required — our intake model translates intent into precise capability requirements.",
    detail: "Natural language → structured agent spec in seconds",
  },
  {
    number: "02",
    title: "SYNTHESIZE",
    icon: "⬡",
    description:
      "NEXUS architects the agent from the ground up — selecting capabilities, connecting integrations, running adversarial evals, and stress-testing against real-world edge cases.",
    detail: "Full synthesis: architecture → training → validation",
  },
  {
    number: "03",
    title: "DEPLOY",
    icon: "▲",
    description:
      "One command. Your agent goes live in your stack, scales automatically with demand, learns from every task it completes, and reports back with full observability.",
    detail: "Production-ready in under 10 minutes. SLA guaranteed.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
            — HOW IT WORKS
          </div>
          <h2 className="text-4xl md:text-5xl font-mono font-bold text-matrix-green glow-text-sm">
            THREE STEPS TO
            <br />
            <span className="flicker">INFINITE CAPABILITY</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative"
        >
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-px z-0">
            <motion.div
              variants={drawLine}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="h-full w-full origin-left"
              style={{ background: "linear-gradient(90deg, transparent, #003B00 20%, #00CC33 50%, #003B00 80%, transparent)" }}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, i) => (
              <motion.div key={step.number} variants={fadeInUp} className="flex flex-col items-center md:items-start text-center md:text-left">
                {/* Number circle */}
                <div
                  className="w-16 h-16 flex items-center justify-center border-2 border-matrix-green mb-6 relative bg-black"
                  style={{ boxShadow: "0 0 20px rgba(0,255,65,0.4), inset 0 0 15px rgba(0,255,65,0.1)" }}
                >
                  <span className="text-2xl font-mono font-bold text-matrix-green glow-text-sm">
                    {step.icon}
                  </span>
                  <span
                    className="absolute -top-3 -right-3 w-6 h-6 flex items-center justify-center bg-matrix-green text-black text-xs font-mono font-bold"
                  >
                    {i + 1}
                  </span>
                </div>

                <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-2">
                  STEP {step.number}
                </div>
                <h3 className="text-2xl font-mono font-bold text-matrix-green mb-3 glow-text-sm">
                  {step.title}
                </h3>
                <p className="text-matrix-mid font-mono text-sm leading-relaxed mb-4">
                  {step.description}
                </p>
                <div
                  className="text-matrix-green text-xs font-mono px-3 py-1.5 border-l-2 border-matrix-green"
                  style={{ background: "rgba(0,255,65,0.05)" }}
                >
                  {step.detail}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
