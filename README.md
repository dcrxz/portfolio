# Darwin Ernest Cruz — Portfolio (`dcrxz.com`)

Personal portfolio for AI product orchestration, learning-technology architecture, and spec-driven engineering.

## Architecture Overview

- **Framework:** Next.js 15 (`App Router`), React 19, TypeScript (`strict`), statically exported (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`).
- **Styling & Motion:** Tailwind CSS v4 (`@tailwindcss/postcss` with `@config "../tailwind.config.ts"`), Raycast-style dark bento UI (`#050505` canvas, `1px` `border-white/10` cards, `#6bebff` / `#578cd6` / `#f9cefb` accents), `framer-motion`, and `lucide-react`.
- **Typography:** `Outfit` (`--font-sans`), `Space Mono` (`--font-mono`), and `Bebas Neue` (`--font-bebas`) loaded via `next/font/google` in `app/layout.tsx`.
- **Layout (`app/page.tsx`) & Modular Visuals (`components/visuals/`):**
  - Sticky header with responsive mobile navigation toggle and December 2026 Resume PDF download (`public/Darwin_Ernest_Cruz_Resume_DEC 2026.pdf`).
  - **Hero (`HeroSpotlight.tsx`):** `1px` architectural grid with mouse-tracking radial spotlight (centered static fallback on touch).
  - **01.Builds (`TraversalMiniCanvas.tsx`):** Playable 60 FPS fixed-timestep (`1/60s`) HTML5 `<canvas>` sandbox with elemental boots (`Fire`, `Water`, `Ice`) + Tri-Spec Governance Explorer.
  - **02.Enterprise (`EnterpriseArchitectureSvg.tsx`):** Sanitized enterprise case-study tabs with interactive clickable inline SVG architecture flows + AI Verification Log.
  - **03.AI_Stack (`AiStackTopology.tsx`):** Animated SVG container topology (`Tailscale → Caddy → Ollama + Open WebUI ↔ Langfuse ↔ n8n`) with sanitized node inspection.
  - **04.Audio (`InnerPeacePlayer.tsx`):** Compact sound-only Raycast audio bar using a hidden `youtube-nocookie` stream with animated equalizer bars.
  - **05.Endurance (`EnduranceTelemetry.tsx`):** 4 race milestone cards with custom inline SVG telemetry charts (Hanoi Marathon route silhouette, MILO Half Marathon negative-split chart, Backyard Ultra 5-loop elevation sparkline, Tabuelan Triathlon 16-week volume chart).
  - **06.Connect:** Direct Contact (`dcrxz@pm.me`), Resume PDF, GitHub & LinkedIn.

## Local Development & Verification

```bash
# Start local development server
npm run dev

# Run ESLint check
npm run lint

# Build static export into out/
npm run build

# Run full pre-merge gate (lint + static build)
npm run predeploy-check

# Preview static export locally
npm run start
```

## Deployment (Cloudflare Pages)

Production is hosted on **Cloudflare Pages** and deploys automatically from `origin/main` using the static export directory (`out/`).

1. Develop and verify changes on a feature branch (e.g., `feat/visual-telemetry`).
2. Run `npm run predeploy-check` and confirm zero TypeScript, ESLint, or static-export errors.
3. Merge the feature branch into `main` and push:
   ```bash
   git checkout main
   git merge --no-ff <feature-branch>
   git push origin main
   ```
