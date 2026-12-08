# Portfolio Roadmap (`dcrxz.com`)

## Completed — Sprint 1 (Raycast Precision Dark Overhaul)
- [x] **Design System & Typography:** Configured Tailwind v4 `@config "../tailwind.config.ts"` with `#050505` canvas, `#F5F5F5` text, `#6bebff` primary, `#578cd6` secondary, `#f9cefb` accent, and `Outfit` / `Space Mono` / `Bebas Neue` font variables.
- [x] **6-Section Hybrid Architecture (`app/page.tsx`):** Shipped Hero, `01.Builds` (2D Traversal Prototype + Tri-Spec Explorer), `02.Enterprise` (sanitized case-study tabs + AI Verification Log), `03.AI_Stack`, `04.Audio` (Inner Peace Station), `05.Endurance`, and `06.Connect` footer.
- [x] **Responsive Navigation:** Added lightweight mobile navigation toggle in the sticky header for `<768px` viewports.
- [x] **Static Export & Public-Safe Audit:** Verified `output: "export"`, `trailingSlash: true`, zero SSR/Node APIs, valid `/images/` and `/Darwin_Cruz_Resume.pdf` links, and public-safe sanitization (`dcrxz@pm.me` only).
- [x] **Repo & Script Hygiene:** Removed retired `public/videos/`, `public/CNAME`, and root `CNAME`; replaced auto-push `"deploy"` script with `"predeploy-check": "npm run lint && npm run build"`.

## Remaining — Sprint 2 (Visual & Audio Asset Slots)
- [ ] **2D Traversal Preview:** Capture and drop a gameplay screenshot or sprite sheet at `/public/images/traversal-preview.png` and wire it into the `01.Builds` canvas preview card.
- [ ] **AI Stack Topology Diagram:** Export containerized Docker Compose / Tailscale / Ollama / Langfuse / n8n diagram to `/public/images/ai-stack-topology.png` and render it in `03.AI_Stack`.
- [ ] **Audio Showcase Preview:** Add a mastered `-14 LUFS` WAV/OGG preview snippet under `/public/audio/` (or embed a featured YouTube release) in `04.Audio`.
- [ ] **Optional Asset Cleanup:** Review and remove unused legacy files (`public/images/logo_old.png`, starter SVGs, `components/ScrollSidebar.tsx`) when convenient.

## Pre-Merge & Cloudflare Pages Workflow
- [ ] Run `npm run predeploy-check` on the feature branch and confirm zero TypeScript, ESLint, or static-export errors.
- [ ] Preview the static export locally (`npm run start`) before opening a PR or merging to `main`.
- [ ] Merge into `main` to trigger Cloudflare Pages automatic deployment from `out/`.
