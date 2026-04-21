"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const plans = [
  {
    name: "INITIALIZE",
    price: "$299",
    period: "/month",
    description: "For teams exploring autonomous agents for the first time.",
    features: [
      "5 active agents",
      "1M tasks/month",
      "3 integrations per agent",
      "99.9% SLA uptime",
      "Community support",
      "Full audit trail",
      "Standard response time",
    ],
    cta: "START INITIALIZING",
    highlighted: false,
  },
  {
    name: "ACCELERATE",
    price: "$999",
    period: "/month",
    description: "For companies ready to run critical workflows on autonomous agents.",
    badge: "MOST POPULAR",
    features: [
      "25 active agents",
      "10M tasks/month",
      "Unlimited integrations",
      "99.97% SLA uptime",
      "Priority support (4h SLA)",
      "Full audit trail + compliance exports",
      "Sub-100ms response time",
      "Custom agent training",
      "A/B testing between agents",
    ],
    cta: "ACCELERATE NOW",
    highlighted: true,
  },
  {
    name: "SINGULARITY",
    price: "Custom",
    period: "",
    description: "Unlimited agents, white-glove deployment, and dedicated infrastructure.",
    features: [
      "Unlimited agents",
      "Unlimited tasks",
      "Dedicated infrastructure",
      "99.99% SLA uptime",
      "24/7 dedicated support",
      "On-premise deployment option",
      "Custom model fine-tuning",
      "SOC 2 Type II + HIPAA BAA",
      "SLA-backed implementation",
    ],
    cta: "TALK TO US",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
            — PRICING
          </div>
          <h2 className="text-4xl md:text-5xl font-mono font-bold text-matrix-green glow-text-sm">
            CHOOSE YOUR LEVEL
          </h2>
          <p className="text-matrix-mid font-mono text-sm mt-4 max-w-xl mx-auto">
            No annual lock-ins. Cancel any time. Every plan includes a 14-day free trial.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeInUp}
              className="relative flex flex-col border p-8 transition-all duration-300 hover:-translate-y-1"
              style={{
                borderColor: plan.highlighted ? "#00FF41" : "rgba(0,255,65,0.2)",
                background: plan.highlighted ? "rgba(0,255,65,0.04)" : "#000",
                boxShadow: plan.highlighted
                  ? "0 0 30px rgba(0,255,65,0.3), inset 0 0 30px rgba(0,255,65,0.03)"
                  : "0 0 10px rgba(0,255,65,0.1)",
              }}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-matrix-green text-black text-xs font-mono font-bold px-4 py-1 tracking-widest">
                  {plan.badge}
                </div>
              )}

              <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
                {plan.name}
              </div>

              <div className="flex items-end gap-1 mb-2">
                <span className="text-4xl font-mono font-bold text-matrix-green glow-text-sm">
                  {plan.price}
                </span>
                <span className="text-matrix-mid font-mono text-sm mb-1">{plan.period}</span>
              </div>

              <p className="text-matrix-dim font-mono text-xs leading-relaxed mb-8">
                {plan.description}
              </p>

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="text-matrix-green text-sm font-mono mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-matrix-mid text-xs font-mono">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className="w-full py-3 text-xs font-mono font-semibold tracking-widest uppercase transition-all duration-300"
                style={{
                  background: plan.highlighted ? "#00FF41" : "transparent",
                  color: plan.highlighted ? "#000" : "#00FF41",
                  border: "1px solid #00FF41",
                  boxShadow: plan.highlighted ? "0 0 20px rgba(0,255,65,0.4)" : "none",
                }}
                onMouseEnter={(e) => {
                  if (!plan.highlighted) {
                    (e.currentTarget as HTMLButtonElement).style.background = "#00FF41";
                    (e.currentTarget as HTMLButtonElement).style.color = "#000";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!plan.highlighted) {
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                    (e.currentTarget as HTMLButtonElement).style.color = "#00FF41";
                  }
                }}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
