# Portfolio Roadmap (`dcrxz.com`)

## Completed — Sprint 1 (Raycast Precision Dark Overhaul)
- [x] **Design System & Typography:** Configured Tailwind v4 `@config "../tailwind.config.ts"` with `#050505` canvas, `#F5F5F5` text, `#6bebff` primary, `#578cd6` secondary, `#f9cefb` accent, and `Outfit` / `Space Mono` / `Bebas Neue` font variables.
- [x] **6-Section Hybrid Architecture (`app/page.tsx`):** Shipped Hero, `01.Builds`, `02.Enterprise`, `03.AI_Stack`, `04.Audio`, `05.Endurance`, and `06.Connect` footer.
- [x] **Responsive Navigation:** Added lightweight mobile navigation toggle in the sticky header for `<768px` viewports.
- [x] **Static Export & Public-Safe Audit:** Verified `output: "export"`, `trailingSlash: true`, zero SSR/Node APIs, valid `/images/` and `/Darwin_Cruz_Resume.pdf` links, and public-safe sanitization (`dcrxz@pm.me` only).
- [x] **Repo & Script Hygiene:** Removed retired `public/videos/`, `public/CNAME`, and root `CNAME`; replaced auto-push `"deploy"` script with `"predeploy-check": "npm run lint && npm run build"`.

## Completed — Sprint 2 (Visual & Interactive Telemetry)
- [x] **Hero Architectural Grid & Spotlight:** Built `components/visuals/HeroSpotlight.tsx` with `1px` architectural grid and mouse-tracking radial spotlight (static centered fallback on touch devices).
- [x] **2D Traversal Mini-Canvas:** Built `components/visuals/TraversalMiniCanvas.tsx` with 60 FPS fixed-timestep (`1/60s`) HTML5 canvas physics, elemental boots (`Fire`, `Water`, `Ice`), keyboard + button controls, and live FPS telemetry.
- [x] **Enterprise SVG Architecture Diagrams:** Built `components/visuals/EnterpriseArchitectureSvg.tsx` with clickable inline SVGs for Migration Swimlanes, Pilot Decision Gates (`Scale / Iterate / Stop` + `6Es / AGES`), and Event-Driven Webhook Data Contracts.
- [x] **Animated AI Stack Topology:** Built `components/visuals/AiStackTopology.tsx` with animated `framer-motion` SVG data packets and sanitized clickable node specs (`Tailscale → Caddy → Ollama + Open WebUI ↔ Langfuse ↔ n8n`).
- [x] **Compact Sound-Only YouTube Bar:** Built `components/visuals/InnerPeacePlayer.tsx` as a sleek Raycast audio bar (`~80px` tall) with Play/Stop toggle, clipped `1px × 1px` `youtube-nocookie.com/embed/QuXDJRdygAc?autoplay=1` stream, and animated equalizer bars.
- [x] **Custom Endurance Telemetry SVGs:** Built `components/visuals/EnduranceTelemetry.tsx` with Hanoi Marathon route silhouette, MILO Half Marathon negative-split chart, Backyard Ultra 5-loop elevation sparkline, and Tabuelan Triathlon 16-week volume chart.
- [x] **Resume Asset & CTA Contrast Polish:** Replaced retired `public/Darwin_Cruz_Resume.pdf` with `public/Darwin_Ernest_Cruz_Resume_DEC 2026.pdf` (clean download filename) and upgraded `dcrxz@pm.me` buttons to high-contrast dark surface styling.

## Backlog — Sprint 3 (Optional Polish)
- [ ] **Optional Local Audio Preview:** Add a mastered `-14 LUFS` OGG/WAV preview clip under `/public/audio/` if offline waveform playback is desired alongside the YouTube player.
- [ ] **Optional Asset Cleanup:** Review and remove unused legacy files (`public/images/logo_old.png`, starter SVGs, `components/ScrollSidebar.tsx`).

## Pre-Merge & Cloudflare Pages Workflow
- [ ] Run `npm run predeploy-check` on the feature branch and confirm zero TypeScript, ESLint, or static-export errors.
- [ ] Preview the static export locally (`npm run start`) before merging to `main`.
- [ ] Merge into `main` and push to `origin/main` to trigger Cloudflare Pages automatic deployment from `out/`.
