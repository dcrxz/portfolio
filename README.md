# Darwin Ernest Cruz — Portfolio (`dcrxz.com`)

Personal portfolio for AI product orchestration, learning-technology architecture, and spec-driven engineering.

## Architecture Overview

- **Framework:** Next.js 15 (`App Router`), React 19, TypeScript (`strict`), statically exported (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`).
- **Styling & Motion:** Tailwind CSS v4 (`@tailwindcss/postcss` with `@config "../tailwind.config.ts"`), Mobbin-inspired editorial gallery-light aesthetic (`#FFFFFF` / `#F8F9FA` alternating section bands, elevated `#FFFFFF` cards with `1px solid #E5E7EB` hairlines and `0 8px 30px rgba(0,0,0,0.04)` diffused shadows, `#111111` primary ink, `#52525B` muted text, `#111111` `rounded-full` primary action pills, and `#2563EB` / `#EFF6FF` cobalt focal accents), `framer-motion` spring elevations, and `lucide-react`.
- **Typography:** `Outfit` (`--font-sans`), `Space Mono` (`--font-mono`), and `Bebas Neue` (`--font-bebas`) loaded via `next/font/google` in `app/layout.tsx`.
- **Layout (`app/page.tsx`) & Modular Visuals (`components/visuals/`):**
  - Sticky editorial header with active IntersectionObserver scroll-spy, responsive mobile navigation toggle, and `ResumePreviewModal.tsx` (`public/Darwin_Ernest_Cruz_Resume_DEC 2026.pdf`).
  - **Hero (`HeroSpotlight.tsx` + `TypingRoleText.tsx`):** Light architectural grid with soft cobalt radial pointer spotlight and a smooth client-side typing role pill cycling through `AI Product Orchestrator`, `Enterprise Learning Tech Consultant`, and `Spec-Driven Systems Builder`.
  - **Framework Showcase Rail (`ScrollingMarquee.tsx`):** Hover/focus-pausable horizontal Mobbin screen-rail showcasing `AGES`, `6Es`, `Tri-Spec Governance`, `Ollama + Langfuse`, and `80/20 Endurance` with spring hover cards and placeholder slots for future high-res captures.
  - **01.Builds (`TraversalMiniCanvas.tsx`):** Full-width 16:9 muted looped `/parallax-30s-demo.mp4` demo of the 1/60s fixed-timestep traversal build (`https://play.dcrxz.com/`) + interactive Tri-Spec Governance Explorer (`rules.md`, `gdd.md`, `progress.md`).
  - **02.Enterprise (`EnterpriseArchitectureSvg.tsx`):** Sanitized enterprise case-study tabs with interactive clickable light-canvas SVG architecture blueprints + collapsible AI Audit Log ("What AI Got Wrong").
  - **03.AI_Stack (`AiStackTopology.tsx`):** Animated SVG container topology (`Tailscale → Caddy → Ollama + Open WebUI ↔ Langfuse ↔ n8n`) with sanitized node inspection.
  - **Direct Connection (`#contact`):** Direct Contact (`mailto:dcrxz@pm.me`), Resume PDF preview modal, GitHub, and LinkedIn.
  - **04.Audio (`InnerPeacePlayer.tsx`):** Compact sound-only audio bar using a hidden `youtube-nocookie` stream with animated equalizer bars and `https://youtube.com/@dcrxz001` link.
  - **05.Endurance (`EnduranceTelemetry.tsx`):** 4 spring-hover milestone cards with custom inline SVG telemetry charts (Hanoi Marathon route silhouette, MILO Half Marathon negative-split chart, Backyard Ultra 5-loop elevation sparkline, Tabuelan Triathlon 16-week volume chart) and Strava log link.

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

1. Develop and verify changes on a feature branch (e.g., `exp/mobbin-ui` or `feat/...`).
2. Run `npm run predeploy-check` and confirm zero TypeScript, ESLint, or static-export errors.
3. Merge the feature branch into `main` and push:
   ```bash
   git checkout main
   git merge --no-ff <feature-branch>
   git push origin main
   ```
