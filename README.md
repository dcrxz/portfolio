# Darwin Ernest Cruz — Portfolio (`dcrxz.com`)

Personal portfolio for AI product orchestration, learning-technology architecture, and spec-driven engineering.

## Architecture Overview

- **Framework:** Next.js 15 (`App Router`), React 19, TypeScript (`strict`), statically exported (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`).
- **Styling & Motion:** Tailwind CSS v4 (`@tailwindcss/postcss` with `@config "../tailwind.config.ts"`), Raycast-style dark bento UI (`#050505` canvas, `1px` `border-white/10` cards, `#6bebff` / `#578cd6` / `#f9cefb` accents), `framer-motion`, and `lucide-react`.
- **Typography:** `Outfit` (`--font-sans`), `Space Mono` (`--font-mono`), and `Bebas Neue` (`--font-bebas`) loaded via `next/font/google` in `app/layout.tsx`.
- **Layout (`app/page.tsx`):** Sticky header with responsive mobile navigation toggle and 6 core sections:
  1. `01.Builds` — Minimalist 2D Traversal Prototype & Tri-Spec Governance Explorer
  2. `02.Enterprise` — Sanitized Enterprise Learning Systems & AI Verification Log
  3. `03.AI_Stack` — Self-Hosted AI & Observability Stack
  4. `04.Audio` — Inner Peace Station Automated Multimedia Pipeline
  5. `05.Endurance` — Endurance Telemetry & 80/20 Discipline
  6. `06.Connect` — Direct Contact (`dcrxz@pm.me`), Resume PDF, GitHub & LinkedIn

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

1. Develop and verify changes on a feature branch (e.g., `update/dec-2026`).
2. Run `npm run predeploy-check` and confirm zero TypeScript, ESLint, or static-export errors.
3. Merge the feature branch into `main` and push:
   ```bash
   git checkout main
   git merge --no-ff <feature-branch>
   git push origin main
   ```
