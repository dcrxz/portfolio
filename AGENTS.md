<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Guardrails: dcrxz.com Portfolio

## Stack & Static Hosting Constraints (Cloudflare Pages)
- **Framework:** Next.js 15 (`App Router`), React 19, TypeScript (`strict`), Tailwind CSS v4 (`@tailwindcss/postcss`), `framer-motion`, `lucide-react`.
- **Static Export Only:** `next.config.ts` enforces `output: "export"`, `trailingSlash: true`, and `images: { unoptimized: true }`.
- **Forbidden Features:** NEVER create Next.js `/api` routes, Server Actions, dynamic SSR (`cookies()`, `headers()`), or `next/image` optimization requiring a Node server. All interactivity must run client-side (`"use client"` isolated to leaf components).

## Design System (Raycast Precision Dark Aesthetic)
- **Tokens (`tailwind.config.ts`):** Canvas `#050505` (`brand.background`), Text `#F5F5F5` (`brand.text`), Primary `#6bebff` (`brand.primary`), Secondary `#578cd6` (`brand.secondary`), Accent `#f9cefb` (`brand.accent`).
- **Typography:** Headings/Display in `Bebas Neue` or `Outfit` (`font-sans`); metrics, status badges, and architecture tags in `Space Mono` (`font-mono`).
- **Surface Rules:** Bento cards with `1px` crisp borders (`border-white/10`), subtle surface elevation (`bg-white/[0.02]`), progressive disclosure (tabs/drawers for dense tables), generous section bottom spacing (`py-20` / `mb-24`), zero visual clutter.

## Git & Deployment Workflow
- **Production Trigger:** Cloudflare Pages auto-builds `out/` strictly from `origin/main`.
- **Branch Discipline:** Do all work on feature branches (e.g., `update/dec-2026`). Never push untested changes directly to `main`.
- **Pre-Merge Gate:** Run `npm run predeploy-check` (`npm run lint && npm run build`) and verify zero TypeScript, ESLint, hydration, or static-export errors before merging to `main`.
