import type { Metadata } from "next";
import Link from "next/link";
import { agents } from "@/lib/agents";

export const metadata: Metadata = {
  title: "Agent Marketplace — NEXUS",
  description: "Browse pre-trained autonomous agents ready to deploy into your stack.",
};

const typeColors: Record<string, string> = {
  Automation: "#00FF41",
  Research: "#00CC33",
  Creative: "#00AA2B",
  Analysis: "#00FF41",
  Operations: "#00CC33",
  Compliance: "#009922",
};

export default function AgentsPage() {
  return (
    <div className="min-h-screen bg-black pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16 border-b border-matrix-dark pb-8">
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-3">
            — NEXUS / AGENT MARKETPLACE
          </div>
          <h1 className="text-5xl md:text-6xl font-mono font-bold text-matrix-green glow-text-sm mb-4">
            AGENT MARKETPLACE
          </h1>
          <p className="text-matrix-mid font-mono text-sm max-w-2xl">
            {agents.length} agents active in the network. Each pre-trained on domain-specific data,
            validated at enterprise scale, and ready to deploy in under 10 minutes.
          </p>

          <div className="flex items-center gap-6 mt-6 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-matrix-green pulse-green" />
              <span className="text-matrix-green">ALL AGENTS OPERATIONAL</span>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agents.map((agent) => (
            <Link key={agent.id} href={`/agents/${agent.slug}`} className="group block">
              <div
                className="border border-matrix-dark bg-surface-1 p-6 h-full flex flex-col transition-all duration-300 group-hover:-translate-y-1 group-hover:border-matrix-green"
                style={{ boxShadow: "0 0 10px rgba(0,255,65,0.1)" }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-matrix-green font-mono font-bold text-xl glow-text-sm">
                      {agent.name}
                    </div>
                    <div className="text-matrix-dim text-xs font-mono mt-0.5">{agent.industry}</div>
                  </div>
                  <span
                    className="text-xs font-mono px-2 py-0.5 border flex-shrink-0"
                    style={{ color: typeColors[agent.type], borderColor: typeColors[agent.type] }}
                  >
                    {agent.type}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-matrix-green pulse-green" />
                  <span className="text-matrix-green text-xs font-mono">ACTIVE</span>
                  <span className="text-matrix-dim text-xs font-mono ml-auto">
                    {agent.activeDeployments.toLocaleString()} deployments
                  </span>
                </div>

                <p className="text-matrix-dim text-xs font-mono leading-relaxed mb-4 flex-1">
                  {agent.description.slice(0, 120)}...
                </p>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="bg-black px-2 py-1.5 text-center">
                    <div className="text-matrix-green text-sm font-mono font-bold">
                      {agent.successRate}%
                    </div>
                    <div className="text-matrix-muted text-xs font-mono">Success</div>
                  </div>
                  <div className="bg-black px-2 py-1.5 text-center">
                    <div className="text-matrix-green text-sm font-mono font-bold">
                      {agent.avgResponseMs}ms
                    </div>
                    <div className="text-matrix-muted text-xs font-mono">Latency</div>
                  </div>
                  <div className="bg-black px-2 py-1.5 text-center">
                    <div className="text-matrix-green text-sm font-mono font-bold">
                      {agent.uptime}%
                    </div>
                    <div className="text-matrix-muted text-xs font-mono">Uptime</div>
                  </div>
                </div>

                <div className="text-matrix-green text-xs font-mono text-right group-hover:glow-text-sm transition-all">
                  VIEW AGENT →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
