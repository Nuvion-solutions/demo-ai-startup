@AGENTS.md

# NEXUS — AI Startup Demo Site

## Purpose
Standalone demo site for Nuvion Solutions portfolio. Showcases a fictional
AI startup (NEXUS) that builds autonomous AI agents. Maximum animation,
Matrix aesthetic, everything alive and moving.
Deployed at ai-startup.nuvion-solutions.com.

## Parent portfolio
Nuvion Solutions (nuvion-solutions.com)

## Stack
Next.js 16 App Router + TypeScript + Tailwind v4 (CSS-based config) +
Framer Motion + Three.js (@react-three/fiber) + Mock AI responses

## Aesthetic — Matrix Dark
Pure black backgrounds. Green is the only color (#00FF41).
Everything glows. Monospace fonts. Scanlines. Custom cursor.
Nothing is static — if it can move, it moves.

## Animation rules
- Framer Motion for all scroll/page animations
- Three.js for 3D neural network background (hero-3d.tsx)
- Custom canvas for digital rain (digital-rain.tsx)
- Custom cursor with lagging ring (custom-cursor.tsx)
- Text flickers like CRT monitors on key headlines (.flicker CSS class)
- Numbers count up when scrolled into view (stats.tsx)

## AI Features (MOCK — no API key required)
All AI calls use hardcoded mock responses.
- /api/build-agent → deterministic spec generator (build-agent/route.ts)
- /api/demo-agent → keyword-matching chat responses (demo-agent/route.ts)
- /api/waitlist → personalized welcome message (waitlist/route.ts)
To switch to real Anthropic API: add ANTHROPIC_API_KEY to .env.local
and update the route handlers to use @anthropic-ai/sdk.

## Tailwind v4 Notes
Colors defined via @theme in globals.css (not tailwind.config.ts).
Use: text-matrix-green, bg-matrix-dark, border-matrix-dim, etc.

## Agents data
All 6 agents defined in lib/agents.ts with full specs, stats, integrations.
Industries: E-Commerce, Healthcare, Finance, Logistics, Real Estate, Legal.

