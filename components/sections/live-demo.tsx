"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const AgentBuilder = dynamic(() => import("@/components/ai/agent-builder"), {
  ssr: false,
  loading: () => (
    <div className="h-64 border border-matrix-dark shimmer" />
  ),
});

const AgentChat = dynamic(() => import("@/components/ai/agent-chat"), {
  ssr: false,
  loading: () => (
    <div className="h-64 border border-matrix-dark shimmer" />
  ),
});

export default function LiveDemo() {
  return (
    <>
      {/* Agent Builder */}
      <section id="demo" className="py-32 bg-surface-1">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
              — LIVE DEMO
            </div>
            <h2 className="text-4xl md:text-5xl font-mono font-bold text-matrix-green glow-text-sm flicker">
              BUILD AN AGENT.
              <br />
              RIGHT NOW.
            </h2>
            <p className="text-matrix-mid font-mono text-sm mt-4 max-w-xl mx-auto">
              Describe what you need. Watch NEXUS design it in real time.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <AgentBuilder />
          </motion.div>
        </div>
      </section>

      {/* Echo-1 Chat */}
      <section className="py-32 bg-black">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
              — LIVE AGENT
            </div>
            <h2 className="text-4xl md:text-5xl font-mono font-bold text-matrix-green glow-text-sm">
              TALK TO ECHO-1
            </h2>
            <p className="text-matrix-mid font-mono text-sm mt-4 max-w-xl mx-auto">
              Our general-purpose autonomous agent. Ask it anything — automation strategy,
              technical architecture, ROI analysis.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <AgentChat />
          </motion.div>
        </div>
      </section>
    </>
  );
}
