import type { Metadata } from "next";
import Pricing from "@/components/sections/pricing";
import WaitlistCTA from "@/components/sections/waitlist-cta";

export const metadata: Metadata = {
  title: "Pricing — NEXUS",
  description: "Simple, transparent pricing for autonomous AI agents. Start free, scale without limits.",
};

const faq = [
  {
    q: "What counts as a task?",
    a: "A task is one discrete operation completed by an agent. A support ticket fully resolved, a document reviewed and summarized, an order anomaly investigated and actioned — each is one task. Batch operations count per item processed.",
  },
  {
    q: "Can I run multiple agent types under one plan?",
    a: "Yes. Your agent count and task quota is shared across all agent types in your workspace. You can deploy 5 agents across 5 different industries on INITIALIZE, or mix and match within a single industry.",
  },
  {
    q: "What happens if I exceed my task limit?",
    a: "We never hard-stop your agents mid-operation. You'll receive alerts at 80% and 95% utilization. Overage is billed at $0.003/task on INITIALIZE and $0.0015/task on ACCELERATE.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — 14 days free on any plan, no credit card required. You get full access to the plan's capabilities, including real API integrations and live agent deployment.",
  },
  {
    q: "How does custom agent training work on ACCELERATE?",
    a: "You can upload proprietary data (internal documents, historical logs, customer records) and we fine-tune the agent on your domain-specific information. Training runs are versioned and rollback-capable.",
  },
  {
    q: "What's the difference between ACCELERATE and SINGULARITY?",
    a: "SINGULARITY adds dedicated infrastructure (no shared runtime), unlimited tasks with no overage charges, on-premise deployment options, and a white-glove implementation team for your first 90 days.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-black pt-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
          — PRICING
        </div>
        <h1 className="text-5xl md:text-6xl font-mono font-bold text-matrix-green glow-text-sm mb-4">
          CHOOSE YOUR LEVEL
        </h1>
        <p className="text-matrix-mid font-mono text-sm max-w-xl">
          No annual lock-ins. No setup fees. Cancel any time. 14-day free trial on every plan.
        </p>
      </div>

      <Pricing />

      {/* FAQ */}
      <section className="py-24 bg-surface-1">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-12 text-center">
            — FREQUENTLY ASKED QUESTIONS
          </div>
          <div className="space-y-6">
            {faq.map((item) => (
              <div key={item.q} className="border-b border-matrix-dark pb-6">
                <div className="text-matrix-green font-mono text-sm font-semibold mb-3">
                  {item.q}
                </div>
                <p className="text-matrix-dim font-mono text-xs leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WaitlistCTA />
    </div>
  );
}
