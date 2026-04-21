"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import DigitalRain from "@/components/effects/digital-rain";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
  company: z.string().min(1, "Company name required"),
});
type FormData = z.infer<typeof schema>;

export default function WaitlistCTA() {
  const [submitted, setSubmitted] = useState(false);
  const [confirmationMsg, setConfirmationMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, watch } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const email = watch("email") ?? "";

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      setConfirmationMsg(json.message);
      setSubmitted(true);
    } catch {
      setConfirmationMsg("ACCESS REQUEST RECEIVED. PROCESSING INITIATED.");
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="waitlist" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <DigitalRain opacity={0.18} />

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase">
            — JOIN THE NETWORK
          </div>

          <h2 className="text-4xl md:text-6xl font-mono font-bold text-matrix-green glow-text flicker leading-tight">
            THE FUTURE IS
            <br />
            BUILDING ITSELF
          </h2>

          <p className="text-matrix-mid font-mono text-sm leading-relaxed">
            Join <span className="text-matrix-green">12,000+</span> companies on the waitlist.
            <br />
            Early access includes white-glove onboarding and 3 months at INITIALIZE pricing.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-8">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="your@company.com"
                    className="w-full bg-black border border-matrix-dark px-4 py-3 text-matrix-green font-mono text-sm focus:outline-none focus:border-matrix-green transition-colors placeholder-matrix-muted"
                    style={{ boxShadow: "0 0 0 0 transparent" }}
                    onFocus={(e) => { e.currentTarget.style.boxShadow = "0 0 10px rgba(0,255,65,0.2)"; }}
                    onBlur={(e) => { e.currentTarget.style.boxShadow = "0 0 0 0 transparent"; }}
                  />
                  {errors.email && (
                    <p className="text-matrix-dim text-xs font-mono mt-1">✗ {errors.email.message}</p>
                  )}
                </div>
                <div>
                  <input
                    {...register("company")}
                    type="text"
                    placeholder="Company name"
                    className="w-full bg-black border border-matrix-dark px-4 py-3 text-matrix-green font-mono text-sm focus:outline-none focus:border-matrix-green transition-colors placeholder-matrix-muted"
                    onFocus={(e) => { e.currentTarget.style.boxShadow = "0 0 10px rgba(0,255,65,0.2)"; }}
                    onBlur={(e) => { e.currentTarget.style.boxShadow = "0 0 0 0 transparent"; }}
                  />
                  {errors.company && (
                    <p className="text-matrix-dim text-xs font-mono mt-1">✗ {errors.company.message}</p>
                  )}
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 text-sm font-mono font-bold tracking-[0.3em] uppercase text-black bg-matrix-green hover:bg-transparent hover:text-matrix-green border border-matrix-green transition-all duration-300 disabled:opacity-60"
                style={{ boxShadow: "0 0 25px rgba(0,255,65,0.4)" }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-3">
                    <span className="w-3 h-3 border border-black border-t-transparent rounded-full animate-spin" />
                    PROCESSING REQUEST...
                  </span>
                ) : (
                  "REQUEST ACCESS →"
                )}
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="border border-matrix-green p-8 text-left font-mono text-sm"
              style={{ boxShadow: "0 0 30px rgba(0,255,65,0.2)" }}
            >
              <div className="text-matrix-dim text-xs mb-4">
                {">"} ACCESS REQUEST PROCESSED FOR: {email.toUpperCase()}
              </div>
              <div className="text-matrix-green glow-text-sm leading-relaxed whitespace-pre-line">
                {confirmationMsg}
              </div>
              <div className="mt-4 text-matrix-dim text-xs">
                {">"} STATUS: QUEUED — POSITION {Math.floor(Math.random() * 300 + 100)} OF 12,847
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
