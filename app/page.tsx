"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  FileCode2,
  FileText,
  GitBranch,
  Layers,
  Mail,
  Menu,
  Moon,
  Music,
  Play,
  Sun,
  X,
} from "lucide-react";
import HeroSpotlight from "../components/visuals/HeroSpotlight";
import TraversalMiniCanvas from "../components/visuals/TraversalMiniCanvas";
import EnterpriseArchitectureSvg, {
  type EnterpriseDomainId,
} from "../components/visuals/EnterpriseArchitectureSvg";
import AiStackTopology from "../components/visuals/AiStackTopology";
import InnerPeacePlayer from "../components/visuals/InnerPeacePlayer";
import EnduranceTelemetry from "../components/visuals/EnduranceTelemetry";
import ResumePreviewModal from "../components/visuals/ResumePreviewModal";

const NAV_LINKS = [
  { id: "builds", href: "#builds", label: "01.Builds" },
  { id: "enterprise", href: "#enterprise", label: "02.Enterprise" },
  { id: "infrastructure", href: "#infrastructure", label: "03.AI_Stack" },
  { id: "contact", href: "#contact", label: "Connect" },
  { id: "audio", href: "#audio", label: "04.Audio" },
  { id: "endurance", href: "#endurance", label: "05.Endurance" },
];

const FADE_UP = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.4, ease: "easeOut" as const },
};

const TRI_SPECS = [
  {
    file: "rules.md",
    tag: "CONSTRAINTS & PHYSICS",
    summary:
      "Locks 1/60s fixed-timestep accumulation, immutable file boundaries, and zero external physics dependencies.",
    catchNote:
      "Intercepted variable-frame jump drift from raw requestAnimationFrame deltas via fixed-step clamping.",
  },
  {
    file: "gdd.md",
    tag: "SYSTEMS & MECHANICS",
    summary:
      "Defines elemental boot mechanics (Fire / Water / Ice), collision priority matrices, and damping thresholds.",
    catchNote:
      "Prevented multi-sprint agent context drift by decoupling mechanics specs from canvas rendering code.",
  },
  {
    file: "progress.md",
    tag: "MILESTONE GATES",
    summary:
      "Enforces sequential Git milestone checkpoints so every playable build passes regression checks before expanding scope.",
    catchNote:
      "Guaranteed atomic commits and rollback-safe milestone freezes between mechanics experiments.",
  },
];

const ENTERPRISE_DOMAINS: Array<{
  id: EnterpriseDomainId;
  label: string;
  headline: string;
  problem: string;
  execution: string;
  artifacts: string[];
  outcome: string;
}> = [
  {
    id: "migration",
    label: "01 // Migration & Governance",
    headline: "Operational transformation beyond lift-and-shift",
    problem:
      "Migrating an AI-enabled practice ecosystem while preserving content, SSO, roles, reporting, and support continuity.",
    execution:
      "Aligned IT, security, content, and operations across identity readiness, UAT gates, and reporting parity checks.",
    artifacts: [
      "Versioned End-to-End Launch Checklist SOP",
      "17-Deliverable Documentation & Handoff Portfolio",
      "SSO, Allowlisting & Role Permission Audit Matrices",
    ],
    outcome:
      "Standardized fragmented launch steps into an auditable governance gate separating reporting dependencies from cutover.",
  },
  {
    id: "pilots",
    label: "02 // Controlled Pilots & Strategy",
    headline: "Evidence engines built to answer: Scale, Iterate, or Stop",
    problem:
      "Evaluating virtual-delivery and adaptive-learning platforms under real constraints before multi-year enterprise lock-in.",
    execution:
      "Architected pre/during/post operating models and cohort criteria separating demo capability from enterprise readiness.",
    artifacts: [
      "Scale / Iterate / Stop Pilot Decision Matrix",
      "6Es Platform Evaluation & AGES Learning-Science Rubric",
      "RFI Discovery & Cohort Readiness Frameworks",
    ],
    outcome:
      "Secured leadership approval for structured multi-cohort expansion with AI features behind explicit privacy gates.",
  },
  {
    id: "analytics",
    label: "03 // API Contracts & AI Governance",
    headline: "Field-level data parity and responsible AI controls",
    problem:
      "Unsynchronized schemas across learning platforms, coaching workflows, and BI dashboards—plus overlapping AI tool lifecycles.",
    execution:
      "Authored event-driven data contracts, diagnosed adoption bottlenecks, and built license/usage exception reporting.",
    artifacts: [
      "Event Payload & Taxonomy Validation Contracts",
      "License Rotation & Usage Exception Reporting",
      "AI Consent, Privacy & Retention Review Checklists",
    ],
    outcome:
      "Audited raw API payloads against vendor claims and earned Bronze-level industry recognition on a cross-functional GenAI integration.",
  },
];

const AI_AUDIT_LOG = [
  {
    area: "2D Canvas Physics Loop",
    plausible: "Smooth jump & dash code generated via requestAnimationFrame.",
    defect: "Uncapped frame deltas caused variable jump arcs and wall clipping across refresh rates.",
    fix: "Mandated 1/60s fixed-timestep accumulator clamping in rules.md with boundary checks.",
  },
  {
    area: "Enterprise API Schema Mapping",
    plausible: "Unified JSON payload connecting LMS and simulation endpoints.",
    defect: "Synthesized user-ID keys and completion enums absent from live vendor REST contracts.",
    fix: "Audited raw specs and enforced strict separation between verified fields and assumptions.",
  },
  {
    area: "Simulation Scoring Rubrics",
    plausible: "Fluent conversational evaluation prompts for learner roleplays.",
    defect: "Rewarded surface politeness tokens while missing diagnostic and resolution accuracy.",
    fix: "Anchored rubrics to observable behavioral criteria mapped to the AGES learning model.",
  },
  {
    area: "Static Next.js Build Routing",
    plausible: "Client hooks mixed into server layouts compiled locally without warnings.",
    defect: "Triggered hydration mismatches and broken metadata on static CDN deployment.",
    fix: "Isolated 'use client' leaf boundaries and enforced pre-merge static build verification.",
  },
];

function subscribeTheme(callback: () => void) {
  window.addEventListener("theme-change", callback);
  return () => window.removeEventListener("theme-change", callback);
}

function getThemeSnapshot() {
  return document.documentElement.getAttribute("data-theme") === "light";
}

function getThemeServerSnapshot() {
  return false;
}

export default function Portfolio() {
  const [activeSpec, setActiveSpec] = useState<number | null>(null);
  const [activeDomain, setActiveDomain] = useState(0);
  const [activeAudit, setActiveAudit] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const isLightMode = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  // Active Section Scroll-Spy
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.15, 0.35],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollEdge = () => {
      if (window.scrollY < 160) {
        setActiveSection("");
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection("endurance");
      }
    };

    window.addEventListener("scroll", handleScrollEdge, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollEdge);
    };
  }, []);

  const toggleTheme = () => {
    const nextLight = !isLightMode;
    if (nextLight) {
      document.documentElement.setAttribute("data-theme", "light");
      try {
        localStorage.setItem("theme", "light");
      } catch {
        // ignore storage errors
      }
    } else {
      document.documentElement.removeAttribute("data-theme");
      try {
        localStorage.setItem("theme", "dark");
      } catch {
        // ignore storage errors
      }
    }
    window.dispatchEvent(new Event("theme-change"));
  };

  return (
    <div className="relative min-h-screen bg-brand-background text-brand-text">
      {/* Subtle Top Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_65%_50%_at_50%_-10%,var(--hero-spot),var(--hero-spot-mid)_55%,transparent_100%)]"
      />

      {/* ──────────────────────────────────────────────────────── */}
      {/* STICKY NAVIGATION BAR WITH ACTIVE SCROLL-SPY             */}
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

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 font-mono text-xs text-neutral-400"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1 transition-colors ${
                    isActive
                      ? "text-brand-primary font-bold"
                      : "hover:text-brand-primary"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-brand-primary"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLightMode ? "Switch to Night mode" : "Switch to Day mode"}
              title={isLightMode ? "Switch to Night mode" : "Switch to Day mode"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-neutral-300 hover:border-brand-primary/50 hover:text-brand-primary transition-colors"
            >
              {isLightMode ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5 text-brand-primary" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs font-bold text-brand-text hover:border-brand-primary/50 hover:text-brand-primary transition-colors"
            >
              <FileText className="h-3.5 w-3.5 text-brand-primary" />
              <span>Resume PDF</span>
            </button>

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
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMobileNavOpen(false)}
                    className={`rounded-lg border px-3 py-2 transition-colors ${
                      isActive
                        ? "border-brand-primary/60 bg-brand-primary/15 text-brand-primary font-bold"
                        : "border-white/10 bg-white/[0.02] hover:border-brand-primary/50 hover:text-brand-primary"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-6 pt-12 pb-16 space-y-24">
        {/* ──────────────────────────────────────────────────────── */}
        {/* HERO: CONSULTATIVE POSITIONING                           */}
        {/* ──────────────────────────────────────────────────────── */}
        <HeroSpotlight>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-4xl space-y-5"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-brand-primary">
              <span className="h-2 w-2 rounded-full bg-brand-primary animate-pulse" />
              <span>ENTERPRISE LEARNING TECHNOLOGY &amp; AI PRODUCT CONSULTANT</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-brand-text leading-[1.12]">
              Architecting AI-orchestrated products and{" "}
              <span className="text-brand-primary">governed learning systems</span> that scale.
            </h1>

            <p className="max-w-2xl text-base sm:text-lg text-neutral-300 leading-relaxed">
              Strategic advisor and hands-on systems architect—turning ambiguous platform decisions, learning science, and local AI workflows into verifiable prototypes and decision-ready operating models.
            </p>

            {/* Primary CTA Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="mailto:dcrxz@pm.me"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-5 py-2.5 font-sans text-sm font-medium text-brand-text hover:border-brand-primary/60 hover:text-brand-primary transition"
              >
                <Mail className="h-4 w-4 text-brand-primary" />
                <span>dcrxz@pm.me</span>
              </a>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 font-mono text-xs font-bold text-brand-text hover:border-brand-primary/50 hover:text-brand-primary transition"
              >
                <FileText className="h-4 w-4 text-brand-primary" />
                <span>PREVIEW RESUME (PDF)</span>
              </button>

              <a
                href="https://github.com/dcrxz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2.5 font-sans text-sm font-medium text-neutral-300 hover:border-brand-primary/50 hover:text-brand-primary transition"
              >
                <GitBranch className="h-3.5 w-3.5 text-brand-secondary" />
                <span>github.com/dcrxz</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </HeroSpotlight>

        {/* ──────────────────────────────────────────────────────── */}
        {/* SECTION 01: FULL-WIDTH 2D TRAVERSAL DEMO + TRI-SPEC BAR  */}
        {/* ──────────────────────────────────────────────────────── */}
        <motion.section
          id="builds"
          {...FADE_UP}
          className="scroll-mt-24 border-t border-white/10 pt-14 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-primary">
                01 // Spec-Driven Interactive Build
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
                Minimalist 2D Traversal Prototype
              </h2>
              <p className="text-sm text-neutral-400">
                1/60s fixed-timestep HTML5 engine with elemental boots—governed by a tri-spec markdown contract.
              </p>
            </div>

            <a
              href="https://play.dcrxz.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-primary/15 border border-brand-primary/40 px-4 py-2 font-mono text-xs font-bold text-brand-primary hover:bg-brand-primary hover:text-brand-background transition shrink-0"
            >
              <Play className="h-3.5 w-3.5" />
              <span>PLAY LIVE BUILD</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Primary Full-Width 16:9 Muted Looped Demo Video */}
          <TraversalMiniCanvas />

          {/* Compact Horizontal Tri-Spec Governance Pill Strip */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs text-brand-accent">
                <FileCode2 className="h-4 w-4" />
                <span>TRI-SPEC AGENT GOVERNANCE</span>
              </div>
              <span className="font-mono text-[11px] text-neutral-400">
                Click a spec pill to inspect guardrails
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {TRI_SPECS.map((spec, idx) => {
                const isOpen = activeSpec === idx;
                return (
                  <button
                    key={spec.file}
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveSpec(isOpen ? null : idx)}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left font-mono text-xs transition ${
                      isOpen
                        ? "border-brand-primary/60 bg-brand-primary/10 text-brand-text"
                        : "border-white/10 bg-[#08090C] text-neutral-300 hover:border-brand-primary/40"
                    }`}
                  >
                    <div>
                      <div className="font-bold">{spec.file}</div>
                      <div className="text-[10px] text-neutral-400 mt-0.5">
                        {spec.tag}
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-neutral-400 transition-transform ${
                        isOpen ? "rotate-180 text-brand-primary" : ""
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {activeSpec !== null && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#08090C] p-4 text-xs">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-brand-primary mb-1">
                    {TRI_SPECS[activeSpec].file}
                    {" // Scope"}
                  </div>
                  <p className="text-neutral-300 leading-relaxed">
                    {TRI_SPECS[activeSpec].summary}
                  </p>
                </div>
                <div className="md:border-l md:border-white/10 md:pl-4">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-brand-accent mb-1">
                    Verification Catch
                  </div>
                  <p className="text-neutral-400 leading-relaxed">
                    {TRI_SPECS[activeSpec].catchNote}
                  </p>
                </div>
              </div>
            )}
          </div>
        </motion.section>

        {/* ──────────────────────────────────────────────────────── */}
        {/* SECTION 02: ENTERPRISE LEARNING INNOVATION & GOVERNANCE  */}
        {/* ──────────────────────────────────────────────────────── */}
        <motion.section
          id="enterprise"
          {...FADE_UP}
          className="scroll-mt-24 border-t border-white/10 pt-14 space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-secondary">
                02 // Enterprise Learning Innovation &amp; Governance
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
                Systems Upstream of Training Delivery
              </h2>
              <p className="text-sm text-neutral-400">
                Governed migrations, controlled pilots, and field-level API/AI controls—sanitized for public review.
              </p>
            </div>

            {/* Scannable Metric Pills */}
            <div className="flex flex-wrap gap-2 font-mono text-[11px]">
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-brand-primary font-bold">
                17-Artifact SOP
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-brand-secondary font-bold">
                6Es + AGES
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-brand-accent font-bold">
                Scale / Iterate / Stop
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-emerald-400 font-bold">
                Bronze Industry Award
              </span>
            </div>
          </div>

          {/* Visual-First Advisory Explorer (67% SVG Diagram + 33% Progressive Disclosure) */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
              {ENTERPRISE_DOMAINS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveDomain(idx)}
                  className={`rounded-lg px-3.5 py-2 font-mono text-xs transition ${
                    activeDomain === idx
                      ? "bg-brand-primary text-brand-background font-bold"
                      : "border border-white/10 bg-white/[0.02] text-neutral-300 hover:border-brand-primary/40"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Primary 67% Interactive SVG Blueprint */}
              <div className="lg:col-span-8">
                <EnterpriseArchitectureSvg
                  domainId={ENTERPRISE_DOMAINS[activeDomain].id}
                />
              </div>

              {/* Compact 33% Executive Brief & Collapsible Details */}
              <div className="lg:col-span-4 space-y-3">
                <h3 className="text-lg font-bold text-brand-text leading-snug">
                  {ENTERPRISE_DOMAINS[activeDomain].headline}
                </h3>

                <div className="rounded-xl border border-brand-primary/20 bg-brand-primary/[0.04] p-3.5">
                  <span className="font-mono text-[10px] uppercase text-brand-primary">
                    Verified Outcome
                  </span>
                  <p className="text-xs text-neutral-200 mt-1 leading-relaxed">
                    {ENTERPRISE_DOMAINS[activeDomain].outcome}
                  </p>
                </div>

                <details className="group rounded-xl border border-white/10 bg-[#08090C] p-3.5">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-mono text-xs font-bold text-brand-accent">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5" />
                      <span>
                        Reusable Artifacts (
                        {ENTERPRISE_DOMAINS[activeDomain].artifacts.length})
                      </span>
                    </span>
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="mt-3 space-y-2 border-t border-white/10 pt-3">
                    {ENTERPRISE_DOMAINS[activeDomain].artifacts.map((artifact) => (
                      <li
                        key={artifact}
                        className="flex items-start gap-2 text-xs text-neutral-300"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-primary mt-0.5" />
                        <span>{artifact}</span>
                      </li>
                    ))}
                  </ul>
                </details>

                <details className="group rounded-xl border border-white/10 bg-[#08090C] p-3.5">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-mono text-xs font-bold text-neutral-300">
                    <span>Context &amp; Execution Brief</span>
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="mt-3 space-y-2.5 border-t border-white/10 pt-3 text-xs">
                    <div>
                      <div className="font-mono text-[10px] uppercase text-neutral-500">
                        Friction
                      </div>
                      <p className="text-neutral-300 mt-0.5">
                        {ENTERPRISE_DOMAINS[activeDomain].problem}
                      </p>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase text-neutral-500">
                        Advisory Execution
                      </div>
                      <p className="text-neutral-300 mt-0.5">
                        {ENTERPRISE_DOMAINS[activeDomain].execution}
                      </p>
                    </div>
                  </div>
                </details>
              </div>
            </div>
          </div>

          {/* Collapsible Skeptical Verification Log ("What AI Got Wrong") */}
          <details className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="rounded border border-brand-accent/40 bg-brand-accent/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-brand-accent">
                  AI Audit Log
                </span>
                <span className="text-sm sm:text-base font-bold text-brand-text">
                  What AI Got Wrong — 4 Verified Failure Modes
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-neutral-400 group-hover:text-brand-primary transition">
                <span>Inspect diffs</span>
                <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              </span>
            </summary>

            <div className="mt-5 space-y-4 border-t border-white/10 pt-4">
              <div className="flex flex-wrap gap-2">
                {AI_AUDIT_LOG.map((entry, idx) => (
                  <button
                    key={entry.area}
                    type="button"
                    onClick={() => setActiveAudit(idx)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                      activeAudit === idx
                        ? "border-brand-accent/60 bg-brand-accent/15 text-brand-text font-bold"
                        : "border-white/10 bg-[#08090C] text-neutral-400 hover:text-brand-text"
                    }`}
                  >
                    {entry.area}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="rounded-xl border border-white/10 bg-[#08090C] p-4 space-y-1">
                  <div className="font-mono text-[10px] text-neutral-400">
                    01 // PLAUSIBLE AI OUTPUT
                  </div>
                  <p className="text-xs text-neutral-300">
                    {AI_AUDIT_LOG[activeAudit].plausible}
                  </p>
                </div>
                <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.04] p-4 space-y-1">
                  <div className="font-mono text-[10px] text-rose-300">
                    02 // CRITICAL DEFECT CAUGHT
                  </div>
                  <p className="text-xs text-neutral-200">
                    {AI_AUDIT_LOG[activeAudit].defect}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.04] p-4 space-y-1">
                  <div className="font-mono text-[10px] text-emerald-300">
                    03 // ENGINEERING &amp; SPEC FIX
                  </div>
                  <p className="text-xs text-neutral-200">
                    {AI_AUDIT_LOG[activeAudit].fix}
                  </p>
                </div>
              </div>
            </div>
          </details>
        </motion.section>

        {/* ──────────────────────────────────────────────────────── */}
        {/* SECTION 03: SOVEREIGN LOCAL INFRASTRUCTURE               */}
        {/* ──────────────────────────────────────────────────────── */}
        <motion.section
          id="infrastructure"
          {...FADE_UP}
          className="scroll-mt-24 border-t border-white/10 pt-14 space-y-6"
        >
          <div className="space-y-1.5">
            <span className="font-mono text-xs uppercase tracking-widest text-brand-primary">
              03 // Sovereign Local Infrastructure
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
              Self-Hosted AI &amp; Observability Stack
            </h2>
            <p className="text-sm text-neutral-400">
              Containerized Linux home-lab for local LLM inference, span tracing, and zero-trust automation.
            </p>
          </div>

          <AiStackTopology />
        </motion.section>

        {/* ──────────────────────────────────────────────────────── */}
        {/* DIRECT CONNECTION / LET'S CONNECT                        */}
        {/* ──────────────────────────────────────────────────────── */}
        <motion.section
          id="contact"
          {...FADE_UP}
          className="scroll-mt-24 border-t border-white/10 pt-14"
        >
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-primary">
                Direct Connection // Let&apos;s Connect
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
                Let&apos;s turn complex problems into dependable systems.
              </h2>
              <p className="max-w-xl text-sm text-neutral-400">
                Available for advisory conversations on enterprise learning technology, AI product orchestration, and governed pilot architecture.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="mailto:dcrxz@pm.me"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-5 py-2.5 font-sans text-sm font-medium text-brand-text hover:border-brand-primary/60 hover:text-brand-primary transition"
                >
                  <Mail className="h-4 w-4 text-brand-primary" />
                  <span>dcrxz@pm.me</span>
                </a>

                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs font-bold text-brand-text hover:border-brand-primary/50 hover:text-brand-primary transition"
                >
                  <FileText className="h-4 w-4 text-brand-primary" />
                  <span>PREVIEW RESUME PDF</span>
                </button>

                <a
                  href="https://github.com/dcrxz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-4 py-2.5 font-sans text-sm font-medium text-neutral-300 hover:border-brand-primary/50 hover:text-brand-primary transition"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href="https://www.linkedin.com/in/cruzde/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-4 py-2.5 font-sans text-sm font-medium text-neutral-300 hover:border-brand-primary/50 hover:text-brand-primary transition"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="md:col-span-4 flex justify-start md:justify-end">
              <div className="relative aspect-square w-52 sm:w-60 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
                <img
                  src="/images/profile-image.jpg"
                  alt="Darwin Ernest Cruz"
                  className="h-full w-full object-cover grayscale brightness-95"
                />
              </div>
            </div>
          </div>
        </motion.section>

        {/* ──────────────────────────────────────────────────────── */}
        {/* PERSONAL CHAPTER DIVIDER                                 */}
        {/* ──────────────────────────────────────────────────────── */}
        <div
          aria-label="Personal creative and endurance section divider"
          className="flex items-center gap-4 pt-4"
        >
          <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-neutral-400">
            {"// BEYOND WORK — CREATIVE & ENDURANCE SYSTEMS"}
          </span>
          <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
        </div>

        {/* ──────────────────────────────────────────────────────── */}
        {/* SECTION 04: INNER PEACE STATION (SOUND-ONLY BAR)         */}
        {/* ──────────────────────────────────────────────────────── */}
        <motion.section
          id="audio"
          {...FADE_UP}
          className="scroll-mt-24 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-accent">
                04 // Inner Peace Station
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
                Automated Multimedia Pipeline
              </h2>
              <p className="text-sm text-neutral-400">
                Affirmation-driven reggae-dubstep pipeline combining structured LLM cadence specs and -14 LUFS mastering.
              </p>
            </div>

            <a
              href="https://www.youtube.com/@dcrxz001"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-brand-accent/40 bg-brand-accent/10 px-4 py-2 font-mono text-xs font-bold text-brand-accent hover:bg-brand-accent hover:text-brand-background transition shrink-0"
            >
              <Music className="h-3.5 w-3.5" />
              <span>YOUTUBE CHANNEL</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="flex flex-wrap gap-2 font-mono text-[11px]">
            <span className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-neutral-300">
              <strong className="text-brand-primary">01.</strong> Cadence Prompt Spec
            </span>
            <span className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-neutral-300">
              <strong className="text-brand-secondary">02.</strong> yt-dlp + FFmpeg (-14 LUFS)
            </span>
            <span className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-neutral-300">
              <strong className="text-brand-accent">03.</strong> MusicBrainz Picard ID3
            </span>
          </div>

          <InnerPeacePlayer />
        </motion.section>

        {/* ──────────────────────────────────────────────────────── */}
        {/* SECTION 05: ENDURANCE TELEMETRY & 80/20 DISCIPLINE       */}
        {/* ──────────────────────────────────────────────────────── */}
        <motion.section
          id="endurance"
          {...FADE_UP}
          className="scroll-mt-24 border-t border-white/10 pt-14 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-primary">
                05 // Endurance Telemetry &amp; 80/20 Discipline
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
                Systems Beyond the Screen
              </h2>
              <p className="text-sm text-neutral-400">
                Polarized periodization, threshold pacing, and measurable endurance blocks.
              </p>
            </div>

            <a
              href="https://strava.app.link/3e5EXW1MT7b"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-orange-500/40 bg-orange-500/10 px-4 py-2 font-mono text-xs font-bold text-orange-300 hover:bg-orange-500 hover:text-brand-background transition shrink-0"
            >
              <Activity className="h-3.5 w-3.5" />
              <span>STRAVA LOG</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <EnduranceTelemetry />
        </motion.section>

        {/* Minimal Copyright Footer */}
        <footer className="border-t border-white/10 pt-8 text-center font-mono text-xs text-neutral-500">
          © 2026 Darwin Ernest Cruz · Deployed on Cloudflare
        </footer>
      </main>

      {/* Reusable Client-Side Resume Preview Modal */}
      <ResumePreviewModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
