"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Platform", href: "/platform" },
  { label: "Agents", href: "/agents" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300"
        style={{
          background: scrolled ? "rgba(0,0,0,0.95)" : "rgba(0,0,0,0.6)",
          borderBottom: scrolled
            ? "1px solid rgba(0,255,65,0.5)"
            : "1px solid rgba(0,255,65,0.15)",
          boxShadow: scrolled ? "0 0 20px rgba(0,255,65,0.15)" : "none",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-mono font-bold text-xl text-matrix-green glow-text-sm tracking-widest">
            [NEXUS]
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-matrix-mid hover:text-matrix-green text-sm font-mono tracking-widest uppercase transition-colors duration-200 hover:glow-text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex">
            <a
              href="#waitlist"
              className="px-5 py-2 text-xs font-mono font-semibold tracking-widest text-matrix-green uppercase border border-matrix-green hover:bg-matrix-green hover:text-black transition-all duration-300"
              style={{ boxShadow: "0 0 10px rgba(0,255,65,0.2)" }}
            >
              REQUEST ACCESS
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span
              className="w-5 h-0.5 bg-matrix-green transition-all duration-300"
              style={{
                transform: menuOpen ? "rotate(45deg) translate(3px, 3px)" : "none",
              }}
            />
            <span
              className="w-5 h-0.5 bg-matrix-green transition-all duration-300"
              style={{ opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="w-5 h-0.5 bg-matrix-green transition-all duration-300"
              style={{
                transform: menuOpen ? "rotate(-45deg) translate(3px, -3px)" : "none",
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[99] bg-black flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-3xl font-mono font-bold text-matrix-green uppercase tracking-widest glow-text-sm"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.08, duration: 0.3 }}
            >
              <a
                href="#waitlist"
                onClick={() => setMenuOpen(false)}
                className="px-8 py-3 text-sm font-mono font-semibold tracking-widest text-black uppercase bg-matrix-green"
              >
                REQUEST ACCESS
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
