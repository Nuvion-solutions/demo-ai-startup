import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAgentBySlug, getRelatedAgents, agents } from "@/lib/agents";
import AgentChatWrapper from "@/components/ai/agent-chat-wrapper";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return agents.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) return { title: "Agent Not Found — NEXUS" };
  return {
    title: `${agent.name} — ${agent.industry} Agent — NEXUS`,
    description: agent.description.slice(0, 155),
  };
}

const typeColors: Record<string, string> = {
  Automation: "#00FF41",
  Research: "#00CC33",
  Creative: "#00AA2B",
  Analysis: "#00FF41",
  Operations: "#00CC33",
  Compliance: "#009922",
};

export default async function AgentDetailPage({ params }: Props) {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) notFound();

  const related = getRelatedAgents(agent);

  return (
    <div className="min-h-screen bg-black pt-24 pb-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Breadcrumb */}
        <div className="text-matrix-dim text-xs font-mono mb-8">
          <Link href="/agents" className="hover:text-matrix-green transition-colors">
            AGENTS
          </Link>
          {" / "}
          <span className="text-matrix-green">{agent.name}</span>
        </div>

        {/* Hero */}
        <div
          className="border border-matrix-green p-8 mb-8 relative"
          style={{ boxShadow: "0 0 40px rgba(0,255,65,0.15)" }}
        >
          <div className="flex flex-col md:flex-row items-start justify-between gap-6">
            <div>
              <div className="text-matrix-dim text-xs font-mono tracking-widest uppercase mb-2">
                {agent.industry} — {agent.type}
              </div>
              <h1 className="text-5xl md:text-7xl font-mono font-bold text-matrix-green glow-text flicker">
                {agent.name}
              </h1>
              <p className="text-matrix-mid font-mono text-lg mt-3 max-w-xl">{agent.tagline}</p>
            </div>

            <div className="flex flex-col gap-3 flex-shrink-0">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-matrix-green pulse-green" />
                <span className="text-matrix-green text-sm font-mono font-bold">ACTIVE</span>
                <span
                  className="text-xs font-mono px-2 py-0.5 border ml-2"
                  style={{ color: typeColors[agent.type], borderColor: typeColors[agent.type] }}
                >
                  {agent.type}
                </span>
              </div>
              <div className="text-matrix-dim text-xs font-mono">
                {agent.activeDeployments.toLocaleString()} active deployments
              </div>
              <a
                href="#deploy"
                className="px-6 py-2.5 text-xs font-mono font-bold tracking-widest uppercase text-black bg-matrix-green hover:bg-transparent hover:text-matrix-green border border-matrix-green transition-all duration-300 text-center"
                style={{ boxShadow: "0 0 15px rgba(0,255,65,0.3)" }}
              >
                DEPLOY THIS AGENT
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            ["Tasks Completed", agent.tasksCompleted.toLocaleString()],
            ["Success Rate", `${agent.successRate}%`],
            ["Avg Response", `${agent.avgResponseMs}ms`],
            ["Uptime SLA", `${agent.uptime}%`],
          ].map(([label, value]) => (
            <div
              key={label}
              className="border border-matrix-dark bg-surface-1 p-4 text-center"
              style={{ boxShadow: "0 0 10px rgba(0,255,65,0.08)" }}
            >
              <div className="text-2xl font-mono font-bold text-matrix-green glow-text-sm tabular-nums">
                {value}
              </div>
              <div className="text-matrix-dim text-xs font-mono mt-1 uppercase tracking-wider">{label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Description */}
          <div className="border border-matrix-dark p-6">
            <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
              ABOUT THIS AGENT
            </div>
            <p className="text-matrix-mid font-mono text-sm leading-relaxed">{agent.description}</p>
          </div>

          {/* System stats */}
          <div className="border border-matrix-dark p-6">
            <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
              SYSTEM PROFILE
            </div>
            <div className="space-y-3">
              {Object.entries(agent.systemStats).map(([key, val]) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="text-matrix-dim text-xs font-mono">
                    {key.replace(/([A-Z])/g, " $1").trim().toUpperCase()}
                  </span>
                  <span className="text-matrix-green text-xs font-mono">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Capabilities */}
        <div className="border border-matrix-dark p-6 mb-8">
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-6">
            CAPABILITY MATRIX
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {agent.capabilities.map((cap, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-matrix-green text-sm font-mono flex-shrink-0 mt-0.5">✓</span>
                <span className="text-matrix-mid text-sm font-mono leading-relaxed">{cap}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Integrations + Use cases */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="border border-matrix-dark p-6">
            <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
              INTEGRATION MAP
            </div>
            <div className="flex flex-wrap gap-2">
              {agent.integrations.map((integration) => (
                <span
                  key={integration}
                  className="text-xs font-mono px-3 py-1 border border-matrix-dark text-matrix-mid"
                  style={{ background: "rgba(0,255,65,0.03)" }}
                >
                  {integration}
                </span>
              ))}
            </div>
          </div>

          <div className="border border-matrix-dark p-6">
            <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
              PROVEN USE CASES
            </div>
            <ul className="space-y-3">
              {agent.useCases.map((uc, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-matrix-green font-mono text-sm flex-shrink-0">▸</span>
                  <span className="text-matrix-mid text-xs font-mono leading-relaxed">{uc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Chat demo */}
        <div id="deploy" className="mb-12">
          <div className="text-center mb-6">
            <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-2">
              — LIVE DEMO
            </div>
            <h2 className="text-3xl font-mono font-bold text-matrix-green glow-text-sm">
              TALK TO ECHO-1
            </h2>
            <p className="text-matrix-dim font-mono text-xs mt-2">
              Ask about deploying {agent.name} in your stack
            </p>
          </div>
          <AgentChatWrapper />
        </div>

        {/* Related agents */}
        {related.length > 0 && (
          <div>
            <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-6">
              RELATED AGENTS
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/agents/${rel.slug}`}
                  className="border border-matrix-dark p-6 flex items-center justify-between hover:border-matrix-green transition-colors"
                  style={{ boxShadow: "0 0 8px rgba(0,255,65,0.06)" }}
                >
                  <div>
                    <div className="text-matrix-green font-mono font-bold">{rel.name}</div>
                    <div className="text-matrix-dim text-xs font-mono mt-0.5">{rel.industry}</div>
                  </div>
                  <span className="text-matrix-green text-xs font-mono">VIEW →</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
