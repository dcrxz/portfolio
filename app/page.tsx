"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Download,
  FileCode2,
  Gamepad2,
  GitBranch,
  Layers,
  Mail,
  Menu,
  Music,
  Play,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  Activity,
  X,
} from "lucide-react";

const NAV_LINKS = [
  { href: "#builds", label: "01.Builds" },
  { href: "#enterprise", label: "02.Enterprise" },
  { href: "#infrastructure", label: "03.AI_Stack" },
  { href: "#audio", label: "04.Audio" },
  { href: "#endurance", label: "05.Endurance" },
  { href: "#contact", label: "06.Connect" },
];

const FADE_UP = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45, ease: "easeOut" as const },
};

const TRI_SPECS = [
  {
    file: "rules.md",
    tag: "CONSTRAINTS & PHYSICS",
    accent: "text-brand-primary border-brand-primary/30 bg-brand-primary/10",
    summary:
      "Enforces a fixed 1/60s timestep accumulator loop, immutable file boundaries, explicit TypeScript/canvas contracts, and zero external physics dependencies.",
    catchNote:
      "Intercepted variable-frame jump drift from raw requestAnimationFrame deltas by locking fixed-step physics clamping.",
  },
  {
    file: "gdd.md",
    tag: "SYSTEMS & MECHANICS",
    accent: "text-brand-secondary border-brand-secondary/30 bg-brand-secondary/10",
    summary:
      "Defines core traversal loops, elemental boot mechanics (fire / water / ice), collision priority matrices, and exact velocity/damping thresholds.",
    catchNote:
      "Prevented agent context drift across multi-sprint feature additions by separating mechanics specs from rendering code.",
  },
  {
    file: "progress.md",
    tag: "MILESTONE GATES",
    accent: "text-brand-accent border-brand-accent/30 bg-brand-accent/10",
    summary:
      "Tracks sequential Git milestone completions and regression checkpoints so each playable build is verified before expanding scope.",
    catchNote:
      "Enforced atomic commits and rollback-safe milestone freezes between mechanics experiments.",
  },
];

const ENTERPRISE_DOMAINS = [
  {
    id: "migration",
    label: "01 // Platform Migration & Governance",
    headline: "Operational transformation beyond technical lift-and-shift",
    problem:
      "Moving a core AI-enabled practice ecosystem to a new environment while keeping content, users, roles, SSO, reporting, and support reliable.",
    execution:
      "Coordinated identity/access readiness, UAT criteria, reporting parity checks, and cross-functional swimlanes across IT, security, content, and operations.",
    artifacts: [
      "Versioned End-to-End Launch Checklist SOP",
      "17-Deliverable Documentation & Handoff Portfolio",
      "SSO, Allowlisting & Role Permission Audit Matrices",
    ],
    outcome:
      "Converted fragmented launch steps into an auditable governance standard while separating open reporting dependencies from cutover acceptance.",
  },
  {
    id: "pilots",
    label: "02 // Controlled Pilots & Adaptive Strategy",
    headline: "Evidence engines built to answer: Scale, Iterate, or Stop",
    problem:
      "Evaluating emerging virtual-delivery and adaptive-learning platforms under real operational constraints before multi-year enterprise commitments.",
    execution:
      "Designed pre/during/post operating models, defined cohort comparison criteria, and separated technical proof-of-concept capability from enterprise readiness.",
    artifacts: [
      "Scale / Iterate / Stop Pilot Decision Matrix",
      "6Es Platform Evaluation & AGES Learning-Science Rubric",
      "RFI Discovery & Cohort Readiness Frameworks",
    ],
    outcome:
      "Secured leadership approval for structured multi-cohort expansion while keeping AI features behind explicit security and privacy gates.",
  },
  {
    id: "analytics",
    label: "03 // API Contracts, Analytics & AI Governance",
    headline: "Field-level data parity and responsible AI controls",
    problem:
      "Unsynchronized schemas between learning platforms, coaching workflows, and reporting dashboards—plus overlapping AI authoring tool lifecycles.",
    execution:
      "Authored event-driven data contracts, diagnosed adoption bottlenecks via root-cause analysis, and built license/usage health reporting with privacy gates.",
    artifacts: [
      "Event Payload & Taxonomy Validation Contracts",
      "License Rotation & Usage Exception Reporting",
      "AI Consent, Privacy & Retention Review Checklists",
    ],
    outcome:
      "Prevented premature cutover assumptions by verifying raw API payloads against vendor claims and earned Bronze-level industry recognition on a cross-functional GenAI learning integration.",
  },
];

const AI_AUDIT_LOG = [
  {
    area: "2D Canvas Physics Loop",
    plausible: "Smooth jump & dash code generated via requestAnimationFrame.",
    defect: "Uncapped frame deltas caused variable jump arcs and wall clipping across refresh rates.",
    fix: "Mandated 1/60s fixed-timestep accumulator clamping in rules.md with boundary regression checks.",
  },
  {
    area: "Enterprise API Schema Mapping",
    plausible: "Clean unified JSON payload connecting LMS and simulation endpoints.",
    defect: "Synthesized user-ID keys and completion enums absent from live vendor REST contracts.",
    fix: "Audited raw swagger specifications and enforced strict separation between verified fields and assumptions.",
  },
  {
    area: "Simulation Scoring Rubrics",
    plausible: "Fluent conversational evaluation prompts for learner roleplays.",
    defect: "Rewarded surface politeness tokens while missing actual diagnostic and resolution accuracy.",
    fix: "Anchored rubrics to observable behavioral criteria mapped to the AGES learning-science model.",
  },
  {
    area: "Static Next.js Build Routing",
    plausible: "Client hooks mixed into server layouts compiled locally without warnings.",
    defect: "Triggered hydration mismatches and broken metadata on static CDN deployment.",
    fix: "Isolated 'use client' leaf boundaries and enforced pre-merge static build verification.",
  },
];

export default function Portfolio() {
  const [activeSpec, setActiveSpec] = useState(0);
  const [activeDomain, setActiveDomain] = useState(0);
  const [activeAudit, setActiveAudit] = useState(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-brand-background text-brand-text">
      {/* Subtle Top Radial Glow (Raycast Accent) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_65%_50%_at_50%_-10%,rgba(107,235,255,0.12),rgba(87,140,214,0.04)_55%,transparent_100%)]"
      />

      {/* ──────────────────────────────────────────────────────── */}
      {/* FIXED NAVIGATION BAR                                     */}
      {/* ──────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-brand-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a
            href="#overview"
            className="flex items-center gap-3 text-sm font-bold tracking-tight text-brand-text hover:text-brand-primary transition-colors"
          >
            <div className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-md border border-white/10 bg-neutral-900">
              <img
                src="/images/logo.png"
                alt="Darwin Ernest Cruz Monogram"
                className="h-full w-full object-cover"
              />
            </div>
            <span>Darwin Ernest Cruz</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 font-mono text-xs text-neutral-400">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-brand-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/Darwin_Cruz_Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs font-bold text-brand-text hover:border-brand-primary/50 hover:text-brand-primary transition-colors"
            >
              <Download className="h-3.5 w-3.5 text-brand-primary" />
              <span>Resume PDF</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-nav"
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-neutral-300 hover:border-brand-primary/50 hover:text-brand-primary transition-colors"
            >
              {mobileNavOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-white/[0.07] bg-brand-background/95 px-6 py-4"
          >
            <div className="grid grid-cols-2 gap-2 font-mono text-xs text-neutral-300">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 hover:border-brand-primary/50 hover:text-brand-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-6 pt-16 pb-28 space-y-28">
        {/* ──────────────────────────────────────────────────────── */}
        {/* HERO: 50/50 HYBRID POSITIONING                           */}
        {/* ──────────────────────────────────────────────────────── */}
        <section id="overview" className="pt-8 pb-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl space-y-6"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-brand-primary">
              <span className="h-2 w-2 rounded-full bg-brand-primary animate-pulse" />
              <span>AI PRODUCT ORCHESTRATION // LEARNING INNOVATION &amp; TECHNOLOGY</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-brand-text leading-[1.12]">
              Architecting AI-orchestrated products and{" "}
              <span className="text-brand-primary">governed learning systems</span> that scale.
            </h1>

            <p className="max-w-3xl text-base sm:text-xl text-neutral-300 leading-relaxed">
              Understand first. Then build. I bridge enterprise learning-technology strategy with hands-on spec-driven engineering—translating ambiguous operational problems, learning science, and local AI workflows into verifiable systems and decision-ready artifacts.
            </p>

            {/* Primary CTA Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="mailto:dcrxz@pm.me"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 font-mono text-xs font-bold text-brand-background hover:brightness-110 transition"
              >
                <Mail className="h-4 w-4" />
                <span>dcrxz@pm.me</span>
              </a>

              <a
                href="/Darwin_Cruz_Resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 font-mono text-xs font-bold text-brand-text hover:border-brand-primary/50 hover:text-brand-primary transition"
              >
                <Download className="h-4 w-4 text-brand-primary" />
                <span>DOWNLOAD RESUME (PDF)</span>
              </a>

              <a
                href="https://github.com/dcrxz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-transparent px-4 py-2.5 font-mono text-xs text-neutral-300 hover:border-white/25 hover:text-white transition"
              >
                <GitBranch className="h-3.5 w-3.5 text-brand-secondary" />
                <span>github.com/dcrxz</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </section>

        {/* ──────────────────────────────────────────────────────── */}
        {/* SECTION 01: MINIMALIST 2D TRAVERSAL PROTOTYPE (SPOTLIGHT)*/}
        {/* ──────────────────────────────────────────────────────── */}
        <motion.section
          id="builds"
          {...FADE_UP}
          className="border-t border-white/10 pt-16 space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-primary">
                01 // Spec-Driven Interactive Build
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
                Minimalist 2D Traversal Prototype
              </h2>
              <p className="max-w-2xl text-sm sm:text-base text-neutral-400">
                HTML5/JS canvas prototype testing responsive movement physics and elemental traversal boots—governed by a tri-spec markdown architecture to eliminate AI agent context drift.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href="https://play.dcrxz.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-primary/15 border border-brand-primary/40 px-4 py-2 font-mono text-xs font-bold text-brand-primary hover:bg-brand-primary hover:text-brand-background transition"
              >
                <Play className="h-3.5 w-3.5" />
                <span>PLAY LIVE BUILD</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/dcrxz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-neutral-300 hover:border-white/25 hover:text-white transition"
              >
                <span>Source</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Bento Grid: Interactive Canvas Preview Placeholder + Tri-Spec Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Visual Viewport Placeholder */}
            <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex flex-col justify-between space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-brand-primary">
                  <Gamepad2 className="h-4 w-4" />
                  <span>play.dcrxz.com // HTML5 CANVAS</span>
                </div>
                <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                  60 FPS LOCKED
                </span>
              </div>

              {/* Clean Architectural Placeholder Viewport */}
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-dashed border-white/15 bg-[#08090C] p-6 flex flex-col items-center justify-center text-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(107,235,255,0.08),transparent_70%)]" />
                <div className="relative z-10 space-y-3 max-w-sm">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-brand-primary/30 bg-brand-primary/10 text-brand-primary">
                    <Gamepad2 className="h-5 w-5" />
                  </div>
                  <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
                    Canvas Preview Capture Slot
                  </p>
                  <p className="text-xs text-neutral-400">
                    Drop a static screenshot or gameplay sprite sheet at{" "}
                    <code className="text-brand-primary">/public/images/traversal-preview.png</code>{" "}
                    or launch the live sandbox directly.
                  </p>
                  <a
                    href="https://play.dcrxz.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-brand-primary hover:underline pt-1"
                  >
                    <span>Open interactive build at play.dcrxz.com</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-1 font-mono text-xs">
                <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
                  <div className="text-neutral-500 text-[11px]">TIMESTEP</div>
                  <div className="text-brand-text font-bold mt-0.5">1/60s Fixed</div>
                </div>
                <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
                  <div className="text-neutral-500 text-[11px]">MECHANICS</div>
                  <div className="text-brand-secondary font-bold mt-0.5">3 Elemental Boots</div>
                </div>
                <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
                  <div className="text-neutral-500 text-[11px]">RUNTIME</div>
                  <div className="text-brand-accent font-bold mt-0.5">Zero-Dep JS</div>
                </div>
              </div>
            </div>

            {/* Right: Interactive Tri-Spec Governance Explorer */}
            <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs text-brand-accent">
                  <FileCode2 className="h-4 w-4" />
                  <span>TRI-SPEC AGENT GOVERNANCE</span>
                </div>
                <h3 className="text-xl font-bold text-brand-text">
                  Preventing AI Hallucinations via Markdown Guardrails
                </h3>
                <p className="text-sm text-neutral-400">
                  Select a spec layer below to inspect how agent execution boundaries are enforced across Git milestones:
                </p>
              </div>

              {/* Spec Selector Tabs */}
              <div className="grid grid-cols-3 gap-2">
                {TRI_SPECS.map((spec, idx) => (
                  <button
                    key={spec.file}
                    type="button"
                    onClick={() => setActiveSpec(idx)}
                    className={`rounded-lg border px-3 py-2.5 text-left font-mono text-xs transition ${
                      activeSpec === idx
                        ? "border-brand-primary/60 bg-brand-primary/10 text-brand-text"
                        : "border-white/10 bg-white/[0.02] text-neutral-400 hover:border-white/20 hover:text-neutral-200"
                    }`}
                  >
                    <div className="font-bold">{spec.file}</div>
                    <div className="text-[10px] opacity-75 truncate mt-0.5">
                      {spec.tag}
                    </div>
                  </button>
                ))}
              </div>

              {/* Active Spec Detail Card */}
              <div className="rounded-xl border border-white/10 bg-[#08090C] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-brand-primary">
                    {TRI_SPECS[activeSpec].file}
                  </span>
                  <span
                    className={`rounded border px-2 py-0.5 font-mono text-[10px] ${TRI_SPECS[activeSpec].accent}`}
                  >
                    {TRI_SPECS[activeSpec].tag}
                  </span>
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {TRI_SPECS[activeSpec].summary}
                </p>
                <div className="border-t border-white/10 pt-3">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-brand-accent mb-1">
                    Verification Catch
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {TRI_SPECS[activeSpec].catchNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ──────────────────────────────────────────────────────── */}
        {/* SECTION 02: ENTERPRISE LEARNING SYSTEMS (SANITIZED)      */}
        {/* ──────────────────────────────────────────────────────── */}
        <motion.section
          id="enterprise"
          {...FADE_UP}
          className="border-t border-white/10 pt-16 space-y-10"
        >
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-brand-secondary">
              02 // Enterprise Learning Innovation &amp; Governance
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
              Systems Upstream of Training Delivery
            </h2>
            <p className="max-w-3xl text-sm sm:text-base text-neutral-400 leading-relaxed">
              Operating at the intersection of learning science, product ownership, IT security, and analytics—converting ambiguous enterprise needs into governed pilots, standardized migrations, and reusable operating models.
            </p>
          </div>

          {/* 4 Capability Pillar Cards (Sanitized Public-Safe Signals) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5 space-y-2">
              <div className="font-mono text-xs text-brand-primary">GOVERNANCE</div>
              <div className="text-2xl font-bold text-brand-text">17-Artifact SOP</div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Structured documentation, UAT gates, SSO readiness, and BAU handoff playbooks.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5 space-y-2">
              <div className="font-mono text-xs text-brand-secondary">LEARNING SCIENCE</div>
              <div className="text-2xl font-bold text-brand-text">6Es + AGES</div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Platform evaluation matrices and simulation rubrics anchored in cognitive retention principles.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5 space-y-2">
              <div className="font-mono text-xs text-brand-accent">PILOT RIGOR</div>
              <div className="text-2xl font-bold text-brand-text">Scale / Iterate / Stop</div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Controlled cohorts separating promising vendor demos from production readiness.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5 space-y-2">
              <div className="font-mono text-xs text-emerald-400">RECOGNITION</div>
              <div className="text-2xl font-bold text-brand-text">Bronze Industry Award</div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Led learning-platform integration for a cross-functional generative-AI learning solution.
              </p>
            </div>
          </div>

          {/* Interactive Sanitized Case Study Explorer */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
              {ENTERPRISE_DOMAINS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveDomain(idx)}
                  className={`rounded-lg px-3.5 py-2 font-mono text-xs transition ${
                    activeDomain === idx
                      ? "bg-brand-primary text-brand-background font-bold"
                      : "border border-white/10 bg-white/[0.02] text-neutral-300 hover:border-white/25"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-xl font-bold text-brand-text">
                  {ENTERPRISE_DOMAINS[activeDomain].headline}
                </h3>

                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-mono text-xs uppercase text-neutral-500">
                      Context &amp; Friction
                    </span>
                    <p className="text-neutral-300 mt-1">
                      {ENTERPRISE_DOMAINS[activeDomain].problem}
                    </p>
                  </div>

                  <div>
                    <span className="font-mono text-xs uppercase text-neutral-500">
                      Systems Execution
                    </span>
                    <p className="text-neutral-300 mt-1">
                      {ENTERPRISE_DOMAINS[activeDomain].execution}
                    </p>
                  </div>

                  <div className="rounded-xl border border-brand-primary/20 bg-brand-primary/[0.04] p-4">
                    <span className="font-mono text-xs uppercase text-brand-primary">
                      Verified Outcome
                    </span>
                    <p className="text-neutral-200 mt-1">
                      {ENTERPRISE_DOMAINS[activeDomain].outcome}
                    </p>
                  </div>
                </div>
              </div>

              {/* Representative Artifact Card */}
              <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#08090C] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-brand-accent">
                    Reusable Artifacts Left Behind
                  </span>
                  <Layers className="h-4 w-4 text-brand-accent" />
                </div>

                <ul className="space-y-2.5">
                  {ENTERPRISE_DOMAINS[activeDomain].artifacts.map((artifact) => (
                    <li
                      key={artifact}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-primary mt-0.5" />
                      <span>{artifact}</span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-dashed border-white/10 pt-3 font-mono text-[11px] text-neutral-500">
                  Redacted architecture diagram placeholder — representative specimen ready for live walkthroughs.
                </div>
              </div>
            </div>
          </div>

          {/* Human Judgment Log: "What AI Got Wrong" */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-brand-accent">
                  Skeptical Verification Log
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-brand-text mt-1">
                  What AI Got Wrong — And How Human Verification Caught It
                </h3>
              </div>
              <span className="font-mono text-xs text-neutral-400">
                4 Audited Failure Modes
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {AI_AUDIT_LOG.map((entry, idx) => (
                <button
                  key={entry.area}
                  type="button"
                  onClick={() => setActiveAudit(idx)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                    activeAudit === idx
                      ? "border-brand-accent/60 bg-brand-accent/15 text-brand-text font-bold"
                      : "border-white/10 bg-white/[0.02] text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  {entry.area}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl border border-white/10 bg-[#08090C] p-4 space-y-1.5">
                <div className="font-mono text-[11px] text-neutral-400">
                  01 // PLAUSIBLE AI OUTPUT
                </div>
                <p className="text-xs sm:text-sm text-neutral-300">
                  {AI_AUDIT_LOG[activeAudit].plausible}
                </p>
              </div>
              <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.04] p-4 space-y-1.5">
                <div className="font-mono text-[11px] text-rose-300">
                  02 // CRITICAL DEFECT CAUGHT
                </div>
                <p className="text-xs sm:text-sm text-neutral-200">
                  {AI_AUDIT_LOG[activeAudit].defect}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.04] p-4 space-y-1.5">
                <div className="font-mono text-[11px] text-emerald-300">
                  03 // ENGINEERING &amp; SPEC FIX
                </div>
                <p className="text-xs sm:text-sm text-neutral-200">
                  {AI_AUDIT_LOG[activeAudit].fix}
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ──────────────────────────────────────────────────────── */}
        {/* SECTION 03: SELF-HOSTED AI & OBSERVABILITY STACK         */}
        {/* ──────────────────────────────────────────────────────── */}
        <motion.section
          id="infrastructure"
          {...FADE_UP}
          className="border-t border-white/10 pt-16 space-y-8"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-brand-primary">
              03 // Sovereign Local Infrastructure
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
              Self-Hosted AI &amp; Observability Stack
            </h2>
            <p className="max-w-3xl text-sm sm:text-base text-neutral-400">
              Containerized Linux home-lab engineered to run local open-source LLMs, trace prompt latency spans, and orchestrate autonomous workflows with zero third-party data leakage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-3 hover:border-brand-primary/40 transition">
              <div className="flex items-center justify-between text-brand-primary">
                <ShieldCheck className="h-5 w-5" />
                <span className="font-mono text-[11px]">LAYER 01</span>
              </div>
              <h3 className="font-bold text-base text-brand-text">
                Caddy + Tailscale Mesh
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Automated TLS/SSL reverse proxy paired with encrypted zero-trust mesh networking—no public port exposure.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-3 hover:border-brand-secondary/40 transition">
              <div className="flex items-center justify-between text-brand-secondary">
                <Cpu className="h-5 w-5" />
                <span className="font-mono text-[11px]">LAYER 02</span>
              </div>
              <h3 className="font-bold text-base text-brand-text">
                Ollama + Open WebUI
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                On-premise open-weight LLM inference for local context testing, code assistance, and cost-controlled execution.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-3 hover:border-brand-accent/40 transition">
              <div className="flex items-center justify-between text-brand-accent">
                <Terminal className="h-5 w-5" />
                <span className="font-mono text-[11px]">LAYER 03</span>
              </div>
              <h3 className="font-bold text-base text-brand-text">
                Langfuse Tracing
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Granular prompt execution spans, token accounting, latency bottleneck inspection, and regression scoring.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-3 hover:border-emerald-400/40 transition">
              <div className="flex items-center justify-between text-emerald-400">
                <Server className="h-5 w-5" />
                <span className="font-mono text-[11px]">LAYER 04</span>
              </div>
              <h3 className="font-bold text-base text-brand-text">
                n8n Workflow Engine
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Event-driven agent pipelines, webhook connectors, scheduled jobs, and error-handled automation loops.
              </p>
            </div>
          </div>

          {/* Topology Placeholder Strip */}
          <div className="rounded-xl border border-dashed border-white/15 bg-[#08090C] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs text-neutral-400">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-brand-primary shrink-0" />
              <span>
                TOPOLOGY PLACEHOLDER: Add containerized architecture diagram at{" "}
                <code className="text-brand-primary">/public/images/ai-stack-topology.png</code>
              </span>
            </div>
            <span className="text-neutral-500">Docker Compose // Linux</span>
          </div>
        </motion.section>

        {/* ──────────────────────────────────────────────────────── */}
        {/* SECTION 04: INNER PEACE STATION (AI AUDIO PIPELINE)      */}
        {/* ──────────────────────────────────────────────────────── */}
        <motion.section
          id="audio"
          {...FADE_UP}
          className="border-t border-white/10 pt-16 space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-accent">
                04 // Automated Multimedia Pipeline
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
                Inner Peace Station
              </h2>
              <p className="max-w-2xl text-sm sm:text-base text-neutral-400">
                Affirmation-driven electronic and reggae production workflow merging structured LLM lyric scripting, generative audio rendering, and automated mastering/metadata packaging.
              </p>
            </div>

            <a
              href="https://www.youtube.com/@dcrxz001"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-brand-accent/40 bg-brand-accent/10 px-4 py-2 font-mono text-xs font-bold text-brand-accent hover:bg-brand-accent hover:text-brand-background transition shrink-0"
            >
              <Music className="h-3.5 w-3.5" />
              <span>LISTEN ON YOUTUBE</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-3">
              <span className="font-mono text-xs text-brand-primary">
                STAGE 01 // LYRIC &amp; CADENCE SPEC
              </span>
              <h3 className="font-bold text-lg text-brand-text">
                Structured Prompt Templates
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Parameterized affirmation themes, rhythmic cadence constraints, and reggae-dubstep fusion tags engineered for consistent generative audio rendering.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-3">
              <span className="font-mono text-xs text-brand-secondary">
                STAGE 02 // INGESTION &amp; MASTERING
              </span>
              <h3 className="font-bold text-lg text-brand-text">
                yt-dlp + FFmpeg (-14 LUFS)
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Automated asset extraction, lossless transcoding, channel balancing, and loudness normalization to -14 LUFS streaming standards.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-3">
              <span className="font-mono text-xs text-brand-accent">
                STAGE 03 // CATALOGUE PACKAGING
              </span>
              <h3 className="font-bold text-lg text-brand-text">
                MusicBrainz Picard Tagging
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Systematic ID3 metadata injection, genre taxonomy indexing, and archival release organization across offline playback libraries.
              </p>
            </div>
          </div>

          {/* Audio Embed / Cover Art Placeholder */}
          <div className="rounded-xl border border-dashed border-white/15 bg-[#08090C] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="font-mono text-xs text-brand-accent">
                AUDIO SHOWCASE PLACEHOLDER
              </div>
              <p className="text-xs text-neutral-400">
                Embed a featured YouTube release or drop a mastered WAV/OGG preview snippet in{" "}
                <code className="text-brand-primary">/public/audio/</code> when ready.
              </p>
            </div>
            <a
              href="https://www.youtube.com/@dcrxz001"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-brand-primary hover:underline shrink-0"
            >
              youtube.com/@dcrxz001 →
            </a>
          </div>
        </motion.section>

        {/* ──────────────────────────────────────────────────────── */}
        {/* SECTION 05: ENDURANCE TELEMETRY & SOMETHING FUN          */}
        {/* ──────────────────────────────────────────────────────── */}
        <motion.section
          id="endurance"
          {...FADE_UP}
          className="border-t border-white/10 pt-16 space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-primary">
                05 // Systems Beyond the Screen
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
                Endurance Telemetry &amp; 80/20 Discipline
              </h2>
              <p className="max-w-2xl text-sm sm:text-base text-neutral-400">
                Sustainable systems beat short bursts of intensity. The same structured tracking, pacing discipline, and recovery loops that govern enterprise delivery power my endurance training.
              </p>
            </div>

            <a
              href="https://strava.app.link/3e5EXW1MT7b"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-orange-500/40 bg-orange-500/10 px-4 py-2 font-mono text-xs font-bold text-orange-300 hover:bg-orange-500 hover:text-brand-background transition shrink-0"
            >
              <Activity className="h-3.5 w-3.5" />
              <span>STRAVA TRAINING LOG</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-2">
              <div className="flex items-center justify-between font-mono text-xs text-brand-primary">
                <span>MARATHON</span>
                <Trophy className="h-3.5 w-3.5" />
              </div>
              <div className="text-xl font-bold text-brand-text">42.2 km</div>
              <div className="text-xs font-medium text-neutral-300">
                Standard Chartered Hanoi Marathon
              </div>
              <p className="text-xs text-neutral-500">
                18-week polarized 80/20 block periodization and aerobic threshold pacing.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-2">
              <div className="flex items-center justify-between font-mono text-xs text-brand-secondary">
                <span>HALF MARATHON PR</span>
                <Trophy className="h-3.5 w-3.5" />
              </div>
              <div className="text-xl font-bold text-brand-text">1:44:30</div>
              <div className="text-xs font-medium text-neutral-300">
                National MILO Marathon Qualifier
              </div>
              <p className="text-xs text-neutral-500">
                Hit regional championship qualifying standard through lactate threshold splits.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-2">
              <div className="flex items-center justify-between font-mono text-xs text-brand-accent">
                <span>TRAIL ULTRA</span>
                <Trophy className="h-3.5 w-3.5" />
              </div>
              <div className="text-xl font-bold text-brand-text">34 km (5 Loops)</div>
              <div className="text-xs font-medium text-neutral-300">
                Backyard Ultra Trail Race
              </div>
              <p className="text-xs text-neutral-500">
                Hourly loop elimination format testing systematic glycogen fueling and grit.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-2">
              <div className="flex items-center justify-between font-mono text-xs text-emerald-400">
                <span>MULTI-SPORT</span>
                <Trophy className="h-3.5 w-3.5" />
              </div>
              <div className="text-xl font-bold text-brand-text">117-Hr Build</div>
              <div className="text-xs font-medium text-neutral-300">
                Tabuelan Triathlon Finisher
              </div>
              <p className="text-xs text-neutral-500">
                16-week swim-bike-run conditioning protocol balanced alongside full-time product work.
              </p>
            </div>
          </div>
        </motion.section>

        {/* ──────────────────────────────────────────────────────── */}
        {/* SECTION 06: FOOTER & DIRECT ROUTING                      */}
        {/* ──────────────────────────────────────────────────────── */}
        <footer
          id="contact"
          className="border-t border-white/10 pt-16 pb-8"
        >
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-5">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-primary">
                06 // Direct Connection
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
                Let&apos;s turn complex problems into dependable systems.
              </h2>
              <p className="max-w-xl text-sm text-neutral-400 leading-relaxed">
                Open to conversations on AI product orchestration, learning-technology architecture, and governed pilot design.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="mailto:dcrxz@pm.me"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 font-mono text-xs font-bold text-brand-background hover:brightness-110 transition"
                >
                  <Mail className="h-4 w-4" />
                  <span>EMAIL: dcrxz@pm.me</span>
                </a>

                <a
                  href="/Darwin_Cruz_Resume.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs font-bold text-brand-text hover:border-brand-primary/50 hover:text-brand-primary transition"
                >
                  <Download className="h-4 w-4 text-brand-primary" />
                  <span>DOWNLOAD RESUME PDF</span>
                </a>

                <a
                  href="https://github.com/dcrxz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-4 py-2.5 font-mono text-xs text-neutral-300 hover:border-white/25 hover:text-white transition"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href="https://www.linkedin.com/in/cruzde/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-4 py-2.5 font-mono text-xs text-neutral-300 hover:border-white/25 hover:text-white transition"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <p className="font-mono text-xs text-neutral-500 pt-2">
                © 2026 Darwin Ernest Cruz · Built with Next.js &amp; Tailwind CSS · Deployed on Cloudflare Pages
              </p>
            </div>

            <div className="md:col-span-4 flex justify-start md:justify-end">
              <div className="relative aspect-square w-56 sm:w-64 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
                <img
                  src="/images/profile-image.jpg"
                  alt="Darwin Ernest Cruz"
                  className="h-full w-full object-cover grayscale brightness-95"
                />
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}