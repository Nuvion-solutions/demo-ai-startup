import Link from "next/link";

const footerLinks = {
  Product: [
    { label: "Platform", href: "/platform" },
    { label: "Agent Marketplace", href: "/agents" },
    { label: "Pricing", href: "/pricing" },
    { label: "Documentation", href: "#" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Security", href: "#" },
  ],
  Legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "DPA", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-black border-t border-matrix-dark">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2">
            <div className="font-mono font-bold text-2xl text-matrix-green glow-text-sm tracking-widest mb-4">
              [NEXUS]
            </div>
            <p className="text-matrix-dim text-sm font-mono leading-relaxed max-w-xs">
              Autonomous AI agents that design, train, and deploy other AI
              systems. The next layer of intelligence.
            </p>
            <p className="text-matrix-muted text-xs font-mono mt-4">
              Distributed Network — Global
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <div className="text-matrix-dim text-xs font-mono tracking-[0.3em] uppercase mb-4">
                {category}
              </div>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-matrix-muted hover:text-matrix-green text-xs font-mono transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div
          className="pt-8 border-t border-matrix-dark flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-matrix-green pulse-green inline-block" />
            <span className="text-matrix-green">ALL SYSTEMS OPERATIONAL</span>
          </div>

          <div className="text-matrix-dim text-xs font-mono text-center">
            Built by{" "}
            <a
              href="https://nuvion-solutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-matrix-mid hover:text-matrix-green transition-colors"
            >
              Nuvion Solutions
            </a>{" "}
            ·{" "}
            <span className="text-matrix-muted">
              This is a demo site built for portfolio purposes
            </span>
          </div>

          <div className="text-matrix-muted text-xs font-mono">
            © 2026 NEXUS. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
