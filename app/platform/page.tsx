import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Platform — NEXUS",
  description: "The NEXUS platform: architecture, capabilities, and how it all works under the hood.",
};

const capabilities = [
  {
    code: "01",
    title: "META-SYNTHESIS ENGINE",
    description:
      "The core of NEXUS. A multi-stage model that translates plain-English requirements into fully-specified agent architectures — capability graph, integration manifest, safety constraints, and deployment configuration — in under 90 seconds.",
  },
  {
    code: "02",
    title: "DISTRIBUTED RUNTIME",
    description:
      "Every agent runs in an isolated execution environment with guaranteed resources, auto-scaling up to 10,000 concurrent task executions, and sub-100ms cold starts. No shared infrastructure. No noisy neighbors.",
  },
  {
    code: "03",
    title: "CONTINUOUS LEARNING LOOP",
    description:
      "Agents improve on every task. Success signals, exception logs, and human feedback flow back into the domain-specific fine-tuning pipeline. Your agent gets smarter with every month of operation.",
  },
  {
    code: "04",
    title: "UNIVERSAL INTEGRATION LAYER",
    description:
      "340+ pre-built connectors covering every major enterprise system. For anything custom: a declarative schema describes the integration and NEXUS builds the connector automatically.",
  },
  {
    code: "05",
    title: "FULL AUDIT + OBSERVABILITY",
    description:
      "Every agent decision is logged with full reasoning chain, confidence score, and action trace. Real-time dashboards, structured log export, and alerting built in. Compliance teams love us.",
  },
  {
    code: "06",
    title: "ZERO-TRUST SECURITY MODEL",
    description:
      "Agents operate with least-privilege credentials. All secrets stored in the NEXUS vault — never in agent memory or logs. SOC 2 Type II certified. HIPAA-ready. GDPR-compliant by architecture.",
  },
];

const architecture = [
  { layer: "CLIENT", description: "Your system via REST API, webhook, or native SDK" },
  { layer: "NEXUS GATEWAY", description: "Auth, rate limiting, routing, and request validation" },
  { layer: "AGENT RUNTIME", description: "Isolated execution environment per agent" },
  { layer: "SYNTHESIS ENGINE", description: "Meta-AI that builds and updates agents" },
  { layer: "INTEGRATION MESH", description: "340+ connectors to your existing stack" },
  { layer: "AUDIT STORE", description: "Immutable decision log with full reasoning traces" },
];

export default function PlatformPage() {
  return (
    <div className="min-h-screen bg-black pt-24 pb-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Hero */}
        <div className="mb-20 border-b border-matrix-dark pb-12">
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
            — THE PLATFORM
          </div>
          <h1 className="text-5xl md:text-7xl font-mono font-bold text-matrix-green glow-text-sm leading-tight mb-6">
            THE NEXUS
            <br />
            <span className="flicker">PLATFORM</span>
          </h1>
          <p className="text-matrix-mid font-mono text-lg max-w-2xl leading-relaxed">
            Six years of infrastructure research distilled into one platform. From prompt to
            production agent in under 10 minutes. From zero agents to a thousand in a single quarter.
          </p>
        </div>

        {/* Architecture diagram */}
        <div className="mb-20">
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-8">
            — ARCHITECTURE
          </div>
          <div
            className="border border-matrix-dark p-8"
            style={{ boxShadow: "0 0 20px rgba(0,255,65,0.1)" }}
          >
            <div className="space-y-0">
              {architecture.map((layer, i) => (
                <div
                  key={layer.layer}
                  className="flex items-center gap-6 py-4 border-b border-matrix-dark last:border-0"
                >
                  <div
                    className="w-8 h-8 flex items-center justify-center border border-matrix-green text-matrix-green font-mono font-bold text-xs flex-shrink-0"
                    style={{ boxShadow: "0 0 8px rgba(0,255,65,0.3)" }}
                  >
                    {architecture.length - i}
                  </div>
                  <div className="flex-1 grid md:grid-cols-2 gap-4">
                    <div className="text-matrix-green text-sm font-mono font-bold tracking-wider">
                      {layer.layer}
                    </div>
                    <div className="text-matrix-dim text-sm font-mono">{layer.description}</div>
                  </div>
                  {i < architecture.length - 1 && (
                    <div className="hidden md:block text-matrix-muted font-mono text-lg">↓</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Capabilities */}
        <div className="mb-20">
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-8">
            — CORE CAPABILITIES
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {capabilities.map((cap) => (
              <div
                key={cap.code}
                className="border border-matrix-dark p-6 hover:border-matrix-green transition-colors group"
                style={{ boxShadow: "0 0 10px rgba(0,255,65,0.06)" }}
              >
                <div className="text-matrix-muted text-xs font-mono tracking-[0.3em] mb-3">
                  {cap.code}
                </div>
                <h3 className="text-matrix-green font-mono font-bold text-sm tracking-widest mb-3 group-hover:glow-text-sm transition-all">
                  {cap.title}
                </h3>
                <p className="text-matrix-dim font-mono text-xs leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          className="border border-matrix-green p-12 text-center"
          style={{ boxShadow: "0 0 40px rgba(0,255,65,0.15)" }}
        >
          <h2 className="text-3xl font-mono font-bold text-matrix-green glow-text-sm mb-4">
            READY TO BUILD?
          </h2>
          <p className="text-matrix-mid font-mono text-sm mb-8 max-w-xl mx-auto">
            Deploy your first agent in under 10 minutes. No credit card required for the 14-day trial.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/#demo"
              className="px-8 py-3 text-sm font-mono font-bold tracking-widest uppercase text-black bg-matrix-green hover:bg-transparent hover:text-matrix-green border border-matrix-green transition-all duration-300"
              style={{ boxShadow: "0 0 20px rgba(0,255,65,0.3)" }}
            >
              BUILD AN AGENT NOW
            </a>
            <a
              href="/agents"
              className="px-8 py-3 text-sm font-mono font-bold tracking-widest uppercase text-matrix-green border border-matrix-green hover:bg-matrix-green hover:text-black transition-all duration-300"
            >
              BROWSE AGENTS
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
