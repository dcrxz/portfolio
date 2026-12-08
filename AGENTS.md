<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Guardrails: dcrxz.com Portfolio

## Stack & Static Hosting Constraints (Cloudflare Pages)
- **Framework:** Next.js 15 (`App Router`), React 19, TypeScript (`strict`), Tailwind CSS v4 (`@tailwindcss/postcss`), `framer-motion`, `lucide-react`.
- **Static Export Only:** `next.config.ts` enforces `output: "export"`, `trailingSlash: true`, and `images: { unoptimized: true }`.
- **Forbidden Features:** NEVER create Next.js `/api` routes, Server Actions, dynamic SSR (`cookies()`, `headers()`), or `next/image` optimization requiring a Node server. All interactivity must run client-side (`"use client"` isolated to leaf components).

## Design System (Mobbin Editorial Gallery-Light Aesthetic)
- **Tokens (`tailwind.config.ts`):** Primary Canvas `#FFFFFF` (`brand.background`), Alternating Band Surface `#F8F9FA` (`brand.surface`), Hairline Border `#E5E7EB` (`brand.border`), Primary Ink `#111111` (`brand.text`), Secondary Muted Text `#52525B` (`brand.muted`), Focal Accent `#2563EB` (`brand.primary`), Soft Tint Badge `#EFF6FF` (`brand.primaryTint`).
- **Typography:** Headings/Display in `Outfit` (`font-sans`) or `Bebas Neue` (`font-bebas`); metrics, floating index badges (`01`–`05`), status tags, and architecture labels in `Space Mono` (`font-mono`).
- **Surface Rules:** Elevated white gallery cards (`#FFFFFF`) with `1px solid #E5E7EB` hairlines and soft diffused elevation shadows (`0 8px 30px rgba(0,0,0,0.04)`), `#111111` background with `#FFFFFF` text `rounded-full` primary action pills, spring hover elevations (`y: -4`), alternating `#FFFFFF` / `#F8F9FA` section bands, progressive disclosure for dense specs/tables, and zero visual clutter.

## Git & Deployment Workflow
- **Production Trigger:** Cloudflare Pages auto-builds `out/` strictly from `origin/main`.
- **Branch Discipline:** Do all work on feature branches (e.g., `feat/...` or `exp/...`). Never push untested changes directly to `main`.
- **Pre-Merge Gate:** Run `npm run predeploy-check` (`npm run lint && npm run build`) and verify zero TypeScript, ESLint, hydration, or static-export errors before merging to `main`.
