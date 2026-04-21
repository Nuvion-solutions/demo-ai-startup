"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { agents } from "@/lib/agents";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const typeColors: Record<string, string> = {
  Automation: "#00FF41",
  Research: "#00CC33",
  Creative: "#00AA2B",
  Analysis: "#00FF41",
  Operations: "#00CC33",
  Compliance: "#009922",
};

export default function AgentsPreview() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="py-32 bg-surface-1">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
            — ACTIVE AGENTS IN THE NETWORK
          </div>
          <h2 className="text-4xl md:text-5xl font-mono font-bold text-matrix-green glow-text-sm">
            THE AGENT MARKETPLACE
          </h2>
          <p className="text-matrix-mid font-mono text-sm mt-4 max-w-xl mx-auto">
            Pre-trained, battle-tested agents ready to deploy into your stack in minutes.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {agents.map((agent) => (
            <motion.div
              key={agent.id}
              variants={fadeInUp}
              onHoverStart={() => setHoveredId(agent.id)}
              onHoverEnd={() => setHoveredId(null)}
              className="group relative"
            >
              <div
                className="border border-matrix-dark bg-black p-6 h-full flex flex-col transition-all duration-300"
                style={{
                  boxShadow:
                    hoveredId === agent.id
                      ? "0 0 30px rgba(0,255,65,0.4), 0 0 60px rgba(0,255,65,0.1)"
                      : "0 0 10px rgba(0,255,65,0.15)",
                  borderColor:
                    hoveredId === agent.id
                      ? "rgba(0,255,65,0.7)"
                      : "rgba(0,255,65,0.2)",
                  transform: hoveredId === agent.id ? "translateY(-4px)" : "translateY(0)",
                }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-matrix-green font-mono font-bold text-xl glow-text-sm">
                      {agent.name}
                    </div>
                    <div className="text-matrix-dim text-xs font-mono mt-1">
                      {agent.industry}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full pulse-green"
                      style={{ background: typeColors[agent.type] ?? "#00FF41" }}
                    />
                    <span
                      className="text-xs font-mono tracking-widest px-2 py-0.5 border"
                      style={{
                        color: typeColors[agent.type] ?? "#00FF41",
                        borderColor: typeColors[agent.type] ?? "#00FF41",
                      }}
                    >
                      {agent.type}
                    </span>
                  </div>
                </div>

                {/* Status */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-matrix-green pulse-green" />
                  <span className="text-matrix-green text-xs font-mono">ACTIVE</span>
                </div>

                {/* Tagline */}
                <p className="text-matrix-dim text-xs font-mono leading-relaxed mb-4 flex-1">
                  {agent.tagline}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-surface-1 px-3 py-2">
                    <div className="text-matrix-green text-sm font-mono font-bold tabular-nums">
                      {agent.tasksCompleted.toLocaleString()}
                    </div>
                    <div className="text-matrix-muted text-xs font-mono">Tasks</div>
                  </div>
                  <div className="bg-surface-1 px-3 py-2">
                    <div className="text-matrix-green text-sm font-mono font-bold">
                      {agent.successRate}%
                    </div>
                    <div className="text-matrix-muted text-xs font-mono">Success</div>
                  </div>
                </div>

                {/* Deploy button */}
                <Link
                  href={`/agents/${agent.slug}`}
                  className="block text-center py-2 text-xs font-mono font-semibold tracking-widest text-matrix-green uppercase border border-matrix-green transition-all duration-300 hover:bg-matrix-green hover:text-black"
                  style={{
                    opacity: hoveredId === agent.id ? 1 : 0.6,
                    boxShadow:
                      hoveredId === agent.id
                        ? "0 0 15px rgba(0,255,65,0.4)"
                        : "none",
                  }}
                >
                  VIEW + DEPLOY →
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/agents"
            className="inline-block px-8 py-3 text-sm font-mono font-semibold tracking-widest text-matrix-green uppercase border border-matrix-green hover:bg-matrix-green hover:text-black transition-all duration-300"
            style={{ boxShadow: "0 0 15px rgba(0,255,65,0.2)" }}
          >
            BROWSE ALL AGENTS →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
