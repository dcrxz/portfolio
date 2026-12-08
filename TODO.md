# Portfolio Roadmap (`dcrxz.com`)

## Completed — Sprint 1 (Raycast Precision Dark Overhaul)
- [x] **Design System & Typography:** Configured Tailwind v4 `@config "../tailwind.config.ts"` with `Outfit` / `Space Mono` / `Bebas Neue` font variables.
- [x] **6-Section Hybrid Architecture (`app/page.tsx`):** Shipped Hero, `01.Builds`, `02.Enterprise`, `03.AI_Stack`, `04.Audio`, `05.Endurance`, and Direct Connection sections.
- [x] **Responsive Navigation:** Added lightweight mobile navigation toggle and scroll-spy indicator in the sticky header.
- [x] **Static Export & Public-Safe Audit:** Verified `output: "export"`, `trailingSlash: true`, zero SSR/Node APIs, valid `/images/` and resume links, and public-safe sanitization (`dcrxz@pm.me` only).
- [x] **Repo & Script Hygiene:** Removed retired `public/videos/`, `public/CNAME`, and root `CNAME`; replaced auto-push `"deploy"` script with `"predeploy-check": "npm run lint && npm run build"`.

## Completed — Sprint 2 (Visual & Interactive Telemetry)
- [x] **Hero Architectural Grid & Spotlight:** Built `components/visuals/HeroSpotlight.tsx` with `1px` architectural grid and mouse-tracking radial spotlight (static centered fallback on touch devices).
- [x] **2D Traversal Demo Showcase:** Upgraded `components/visuals/TraversalMiniCanvas.tsx` with full-width 16:9 muted looped `/parallax-30s-demo.mp4` gameplay preview and `https://play.dcrxz.com/` launch link.
- [x] **Enterprise SVG Architecture Diagrams:** Built `components/visuals/EnterpriseArchitectureSvg.tsx` with clickable inline SVGs for Migration Swimlanes, Pilot Decision Gates (`Scale / Iterate / Stop` + `6Es / AGES`), and Event-Driven Webhook Data Contracts.
- [x] **Animated AI Stack Topology:** Built `components/visuals/AiStackTopology.tsx` with animated `framer-motion` SVG data packets and sanitized clickable node specs (`Tailscale → Caddy → Ollama + Open WebUI ↔ Langfuse ↔ n8n`).
- [x] **Compact Sound-Only YouTube Bar:** Built `components/visuals/InnerPeacePlayer.tsx` as a compact audio bar (`~80px` tall) with Play/Stop toggle, clipped `1px × 1px` `youtube-nocookie.com/embed/QuXDJRdygAc?autoplay=1` stream, and animated equalizer bars.
- [x] **Custom Endurance Telemetry SVGs:** Built `components/visuals/EnduranceTelemetry.tsx` with Hanoi Marathon route silhouette, MILO Half Marathon negative-split chart, Backyard Ultra 5-loop elevation sparkline, and Tabuelan Triathlon 16-week volume chart.
- [x] **Resume Preview Modal:** Added `components/visuals/ResumePreviewModal.tsx` serving `public/Darwin_Ernest_Cruz_Resume_DEC 2026.pdf`.

## Completed — Sprint 3 (Mobbin Editorial Gallery-Light Overhaul)
- [x] **Mobbin Editorial Palette & Alternating Bands:** Shifted `tailwind.config.ts`, `app/globals.css`, `app/layout.tsx`, and `app/page.tsx` to crisp `#FFFFFF` / `#F8F9FA` alternating section bands, elevated `#FFFFFF` gallery cards (`1px solid #E5E7EB`, `0 8px 30px rgba(0,0,0,0.04)`), `#111111` ink, `#52525B` muted text, `#111111` `rounded-full` primary action pills, and `#2563EB` / `#EFF6FF` cobalt accents.
- [x] **Hero Typing Role Text (`TypingRoleText.tsx`):** Added smooth client-side typing + blinking cursor cycling through `AI Product Orchestrator`, `Enterprise Learning Tech Consultant`, and `Spec-Driven Systems Builder` with `prefers-reduced-motion` support.
- [x] **Horizontal Framework Rail (`ScrollingMarquee.tsx`):** Added hover/focus-pausable Mobbin screen-rail showcasing `AGES`, `6Es`, `Tri-Spec Governance`, `Ollama + Langfuse`, and `80/20 Endurance` with `framer-motion` spring hover elevations (`y: -4`).
- [x] **Eye-Tracking Hierarchy & Light-Mode SVGs:** Added floating numbered index badges (`01`–`05`), animated cobalt focus rings on primary CTAs, styled `[ASSET PLACEHOLDER]` media slots, and re-skinned all interactive SVG blueprints and telemetry cards to crisp `#111111` / `#2563EB` / `#E5E7EB` strokes on light cards.

## Backlog — Sprint 4 (Media & Optional Polish)
- [ ] **Replace Asset Placeholders:** Swap `[ASSET PLACEHOLDER]` frames in `ScrollingMarquee.tsx` and Section `02.Enterprise` with high-res captures or custom architecture diagrams.
- [ ] **Optional Local Audio Preview:** Add a mastered `-14 LUFS` OGG/WAV preview clip under `/public/audio/` if offline waveform playback is desired alongside the YouTube player.
- [ ] **Optional Asset Cleanup:** Review and remove unused legacy files (`public/images/logo_old.png`, starter SVGs, `components/ScrollSidebar.tsx`).
