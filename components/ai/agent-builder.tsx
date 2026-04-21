"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";

const schema = z.object({
  description: z.string().min(20, "Please describe your agent in at least 20 characters"),
  useCase: z.string().min(1, "Select a use case"),
  industry: z.string().min(1, "Select an industry"),
});
type FormData = z.infer<typeof schema>;

interface AgentSpec {
  agentName: string;
  agentType: string;
  coreFunctions: string[];
  integrations: string[];
  estimatedDeployTime: string;
  taskCapacity: string;
  successRate: string;
  systemPromptPreview: string;
  deploymentCode: string;
}

const loadingLines = [
  "Initializing neural substrate...",
  "Parsing capability requirements...",
  "Mapping domain knowledge graph...",
  "Selecting optimal model architecture...",
  "Generating capability matrix...",
  "Running adversarial eval suite...",
  "Validating integration endpoints...",
  "Compiling deployment manifest...",
  "Final safety evaluation... PASSED",
  "Agent synthesis complete.",
];

export default function AgentBuilder() {
  const [spec, setSpec] = useState<AgentSpec | null>(null);
  const [loading, setLoading] = useState(false);
  const [logLines, setLogLines] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setSpec(null);
    setLogLines([]);

    let i = 0;
    const logInterval = setInterval(() => {
      if (i < loadingLines.length) {
        setLogLines((prev) => [...prev, loadingLines[i]]);
        i++;
      } else {
        clearInterval(logInterval);
      }
    }, 380);

    try {
      const res = await fetch("/api/build-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      clearInterval(logInterval);
      setLogLines(loadingLines);
      setTimeout(() => {
        setSpec(json.spec);
        setLoading(false);
      }, 400);
    } catch {
      clearInterval(logInterval);
      setLoading(false);
    }
  };

  const copyCode = () => {
    if (spec?.deploymentCode) {
      navigator.clipboard.writeText(spec.deploymentCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="text-matrix-dim text-xs font-mono tracking-widest uppercase block mb-2">
            WHAT SHOULD YOUR AGENT DO?
          </label>
          <textarea
            {...register("description")}
            rows={4}
            placeholder="e.g. Monitor our Shopify store for fraudulent orders, automatically flag suspicious transactions over $500, send Slack alerts to the fraud team, and quarantine the order pending manual review..."
            className="w-full bg-black border border-matrix-dark text-matrix-green font-mono text-sm p-4 focus:outline-none focus:border-matrix-green resize-none placeholder-matrix-muted transition-colors"
            onFocus={(e) => { e.currentTarget.style.boxShadow = "0 0 15px rgba(0,255,65,0.15)"; }}
            onBlur={(e) => { e.currentTarget.style.boxShadow = "none"; }}
          />
          {errors.description && (
            <p className="text-matrix-dim text-xs font-mono mt-1">✗ {errors.description.message}</p>
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-matrix-dim text-xs font-mono tracking-widest uppercase block mb-2">
              USE CASE
            </label>
            <select
              {...register("useCase")}
              className="w-full bg-black border border-matrix-dark text-matrix-green font-mono text-sm p-3 focus:outline-none focus:border-matrix-green appearance-none"
            >
              <option value="">Select use case...</option>
              <option value="automation">Process Automation</option>
              <option value="customer-support">Customer Support</option>
              <option value="data-analysis">Data Analysis</option>
              <option value="monitoring">Monitoring & Alerting</option>
              <option value="research">Research & Synthesis</option>
              <option value="compliance">Compliance & Audit</option>
              <option value="sales">Sales & Lead Generation</option>
              <option value="operations">Operations Management</option>
            </select>
            {errors.useCase && (
              <p className="text-matrix-dim text-xs font-mono mt-1">✗ {errors.useCase.message}</p>
            )}
          </div>

          <div>
            <label className="text-matrix-dim text-xs font-mono tracking-widest uppercase block mb-2">
              INDUSTRY
            </label>
            <select
              {...register("industry")}
              className="w-full bg-black border border-matrix-dark text-matrix-green font-mono text-sm p-3 focus:outline-none focus:border-matrix-green appearance-none"
            >
              <option value="">Select industry...</option>
              <option value="ecommerce">E-Commerce & Retail</option>
              <option value="healthcare">Healthcare</option>
              <option value="finance">Finance & Banking</option>
              <option value="logistics">Logistics & Supply Chain</option>
              <option value="real-estate">Real Estate</option>
              <option value="legal">Legal & Compliance</option>
              <option value="saas">SaaS & Technology</option>
              <option value="manufacturing">Manufacturing</option>
              <option value="marketing">Marketing & Media</option>
            </select>
            {errors.industry && (
              <p className="text-matrix-dim text-xs font-mono mt-1">✗ {errors.industry.message}</p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 text-sm font-mono font-bold tracking-[0.3em] uppercase text-black bg-matrix-green hover:bg-transparent hover:text-matrix-green border border-matrix-green transition-all duration-300 disabled:opacity-60"
          style={{ boxShadow: "0 0 20px rgba(0,255,65,0.3)" }}
        >
          {loading ? "SYNTHESIZING AGENT..." : "SYNTHESIZE AGENT →"}
        </button>
      </form>

      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 bg-surface-2 border border-matrix-dark p-6 font-mono text-xs"
          >
            <div className="text-matrix-dim mb-3 text-xs tracking-widest">
              NEXUS SYNTHESIS ENGINE — ACTIVE
            </div>
            {logLines.map((line, i) => (
              <div key={i} className="text-matrix-green leading-6">
                {i === logLines.length - 1 && loading ? (
                  <>
                    <span className="text-matrix-dim mr-2">▸</span>
                    {line}
                    <span className="blink">█</span>
                  </>
                ) : (
                  <>
                    <span className="text-matrix-dim mr-2">✓</span>
                    {line}
                  </>
                )}
              </div>
            ))}
          </motion.div>
        )}

        {spec && !loading && (
          <motion.div
            key="spec"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-8 space-y-6"
          >
            {/* Agent header */}
            <div
              className="border border-matrix-green p-6 bg-black"
              style={{ boxShadow: "0 0 30px rgba(0,255,65,0.2)" }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-matrix-dim text-xs font-mono tracking-widest uppercase mb-1">
                    AGENT SYNTHESIZED
                  </div>
                  <h3 className="text-3xl font-mono font-bold text-matrix-green glow-text-sm">
                    {spec.agentName}
                  </h3>
                  <div className="text-matrix-mid text-sm font-mono mt-1">{spec.agentType}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-matrix-green pulse-green" />
                  <span className="text-matrix-green text-xs font-mono">READY TO DEPLOY</span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  ["Deploy Time", spec.estimatedDeployTime],
                  ["Task Capacity", spec.taskCapacity],
                  ["Success Rate", spec.successRate],
                  ["Type", spec.agentType],
                ].map(([label, val]) => (
                  <div key={label} className="bg-surface-1 px-3 py-2">
                    <div className="text-matrix-green text-sm font-mono font-bold">{val}</div>
                    <div className="text-matrix-muted text-xs font-mono">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core functions */}
            <div className="border border-matrix-dark p-6">
              <div className="text-matrix-dim text-xs font-mono tracking-widest uppercase mb-4">
                CORE FUNCTIONS
              </div>
              <ul className="space-y-2">
                {spec.coreFunctions.map((fn, i) => (
                  <li key={i} className="flex items-start gap-3 text-matrix-mid text-sm font-mono">
                    <span className="text-matrix-green mt-0.5 flex-shrink-0">▸</span>
                    {fn}
                  </li>
                ))}
              </ul>
            </div>

            {/* System prompt preview */}
            <div className="border border-matrix-dark p-6">
              <div className="text-matrix-dim text-xs font-mono tracking-widest uppercase mb-4">
                SYSTEM PROMPT PREVIEW
              </div>
              <p className="text-matrix-mid text-xs font-mono leading-relaxed italic">
                "{spec.systemPromptPreview}"
              </p>
            </div>

            {/* Deployment code */}
            <div className="border border-matrix-dark p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-matrix-dim text-xs font-mono tracking-widest uppercase">
                  DEPLOYMENT COMMAND
                </div>
                <button
                  onClick={copyCode}
                  className="text-xs font-mono text-matrix-mid hover:text-matrix-green transition-colors"
                >
                  {copied ? "✓ COPIED" : "COPY"}
                </button>
              </div>
              <pre className="text-matrix-green text-xs font-mono leading-6 overflow-x-auto whitespace-pre-wrap">
                {spec.deploymentCode}
              </pre>
            </div>

            {/* Deploy button */}
            <button
              onClick={() => alert("Deployment to production coming soon. Contact us to get early access.")}
              className="w-full py-3 text-sm font-mono font-bold tracking-widest uppercase text-matrix-green border border-matrix-green hover:bg-matrix-green hover:text-black transition-all duration-300"
            >
              DEPLOY TO PRODUCTION →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
