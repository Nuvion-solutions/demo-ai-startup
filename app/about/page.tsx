import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — NEXUS",
  description: "The team and mission behind NEXUS — the company that builds the builders.",
};

const team = [
  {
    name: "DR. ELENA VASQUEZ",
    role: "Chief Executive Officer",
    background: "Former Director of AI Research at DeepMind. PhD in Computational Neuroscience, MIT. Built the first commercially viable agent orchestration system in 2021.",
  },
  {
    name: "KAI ODINAKA",
    role: "Chief Technology Officer",
    background: "Co-author of the NEXUS synthesis architecture. Previously led infrastructure at Anthropic. 14 patents in autonomous systems and distributed AI runtime.",
  },
  {
    name: "SARAH MENDEZ",
    role: "VP of Product",
    background: "Former Head of Product at Palantir's commercial division. Obsessed with making powerful AI accessible to operations teams who've never written a line of code.",
  },
  {
    name: "JAMES OKORO",
    role: "VP of Engineering",
    background: "Architect of the NEXUS distributed runtime. Previously Staff Engineer at Stripe. Scaled payment infrastructure to 1M+ TPS before joining NEXUS in Series A.",
  },
];

const milestones = [
  { year: "2020", event: "NEXUS founded. First working prototype of the meta-synthesis engine." },
  { year: "2021", event: "$12M Seed round. First enterprise deployment: 3 agents in production." },
  { year: "2022", event: "$60M Series A. Launched the agent marketplace with 18 initial agents." },
  { year: "2023", event: "10,000th agent deployed. NEXUS runtime hits 99.99% uptime milestone." },
  { year: "2024", event: "$200M Series B. Expanded to EU and APAC. Launched Singularity tier." },
  { year: "2025", event: "1B tasks processed. 47,000+ agents active in the NEXUS network." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black pt-24 pb-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Hero */}
        <div className="mb-20 border-b border-matrix-dark pb-12">
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
            — ABOUT NEXUS
          </div>
          <h1 className="text-5xl md:text-7xl font-mono font-bold text-matrix-green glow-text-sm leading-tight mb-6">
            WE BUILD
            <br />
            <span className="flicker">THE BUILDERS</span>
          </h1>
          <p className="text-matrix-mid font-mono text-lg max-w-2xl leading-relaxed">
            NEXUS was founded on a single conviction: the organizations that win the next decade
            will be the ones that move fastest from problem identification to autonomous solution.
            We exist to make that transition instant.
          </p>
        </div>

        {/* Mission */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div>
            <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
              — OUR MISSION
            </div>
            <p className="text-matrix-mid font-mono text-sm leading-relaxed mb-4">
              Every organization has processes that drain human attention without requiring human
              judgment. Reconciling invoices. Monitoring shipments. Following up with patients.
              Reviewing contracts. The list is endless.
            </p>
            <p className="text-matrix-mid font-mono text-sm leading-relaxed">
              We believe that freeing human attention from these tasks — at scale, reliably, and
              with full accountability — is one of the most important things technology can do
              right now. NEXUS is how that happens.
            </p>
          </div>
          <div>
            <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
              — BY THE NUMBERS
            </div>
            <div className="space-y-4">
              {[
                ["47,293", "Active agents in the network"],
                ["2.3B", "Tasks completed across all agents"],
                ["1,200+", "Enterprise customers in 40+ countries"],
                ["99.97%", "Platform uptime over the last 12 months"],
              ].map(([value, label]) => (
                <div key={label} className="flex items-center gap-4 border-l-2 border-matrix-green pl-4">
                  <span className="text-2xl font-mono font-bold text-matrix-green glow-text-sm w-20 flex-shrink-0">
                    {value}
                  </span>
                  <span className="text-matrix-dim text-xs font-mono">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-8">
            — TIMELINE
          </div>
          <div className="space-y-0">
            {milestones.map((m, i) => (
              <div
                key={m.year}
                className="flex gap-6 py-5 border-b border-matrix-dark last:border-0"
              >
                <div className="text-matrix-green font-mono font-bold text-sm w-12 flex-shrink-0 mt-0.5">
                  {m.year}
                </div>
                <div className="flex-1">
                  <div className="w-full h-px bg-matrix-dark mb-3 relative">
                    <div
                      className="absolute left-0 top-0 h-full bg-matrix-green"
                      style={{ width: `${((i + 1) / milestones.length) * 100}%`, opacity: 0.4 }}
                    />
                  </div>
                  <p className="text-matrix-mid font-mono text-sm">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-8">
            — LEADERSHIP
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="border border-matrix-dark p-6"
                style={{ boxShadow: "0 0 10px rgba(0,255,65,0.06)" }}
              >
                <div className="text-matrix-green font-mono font-bold mb-1">{member.name}</div>
                <div
                  className="text-matrix-green text-xs font-mono mb-4 px-2 py-0.5 inline-block border"
                  style={{
                    borderColor: "rgba(0,255,65,0.4)",
                    background: "rgba(0,255,65,0.05)",
                  }}
                >
                  {member.role}
                </div>
                <p className="text-matrix-dim text-xs font-mono leading-relaxed">{member.background}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Investors */}
        <div
          className="border border-matrix-dark p-8 text-center"
          style={{ boxShadow: "0 0 15px rgba(0,255,65,0.08)" }}
        >
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-6">
            BACKED BY
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {["Andreessen Horowitz", "Sequoia Capital", "Founders Fund", "Tiger Global", "SV Angel"].map((firm) => (
              <span key={firm} className="text-matrix-muted font-mono text-sm tracking-wider">
                {firm}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
