"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const testimonials = [
  {
    quote:
      "We replaced three full-time support agents with HERALD-7 in two weeks. It handles 94% of tickets without escalation, responds in under 100ms, and never has a bad day. The ROI was visible in month one.",
    name: "Marcus Chen",
    role: "CTO",
    company: "Lattice Commerce",
    metric: "94% ticket deflection",
  },
  {
    quote:
      "VECTOR-5 predicted the Rotterdam port congestion 36 hours before it happened and rerouted 847 shipments automatically. We didn't lose a single SLA. Our logistics team still talks about it.",
    name: "Sarah Okonkwo",
    role: "Head of Global Operations",
    company: "NordFreight GmbH",
    metric: "36h delay prediction",
  },
  {
    quote:
      "LEDGER-9 found $340K in duplicate vendor payments in the first 48 hours. We'd been reconciling manually for three years. That single finding paid for the enterprise contract four times over.",
    name: "James Reilly",
    role: "Founder & CFO",
    company: "Meridian Capital",
    metric: "$340K recovered in 48h",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-surface-1">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
            — FIELD REPORTS
          </div>
          <h2 className="text-4xl md:text-5xl font-mono font-bold text-matrix-green glow-text-sm">
            FROM THE NETWORK
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="border border-matrix-dark bg-black p-8 flex flex-col"
              style={{ boxShadow: "0 0 15px rgba(0,255,65,0.1)" }}
            >
              <div className="text-matrix-green text-4xl font-mono mb-4 glow-text-sm">"</div>
              <p className="text-matrix-mid font-mono text-sm leading-relaxed mb-6 flex-1 italic">
                {t.quote}
              </p>
              <div
                className="text-matrix-green text-xs font-mono px-3 py-1.5 mb-6 border-l-2 border-matrix-green"
                style={{ background: "rgba(0,255,65,0.05)" }}
              >
                ↗ {t.metric}
              </div>
              <div>
                <div className="text-matrix-green text-sm font-mono font-bold">{t.name}</div>
                <div className="text-matrix-dim text-xs font-mono mt-0.5">
                  {t.role} — {t.company}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
