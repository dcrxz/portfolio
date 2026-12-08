"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  FileCode2,
  FileText,
  GitBranch,
  Image as ImageIcon,
  Layers,
  Mail,
  Menu,
  Music,
  Play,
  X,
} from "lucide-react";
import HeroSpotlight from "../components/visuals/HeroSpotlight";
import TypingRoleText from "../components/visuals/TypingRoleText";
import ScrollingMarquee from "../components/visuals/ScrollingMarquee";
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
    defect:
      "Uncapped frame deltas caused variable jump arcs and wall clipping across refresh rates.",
    fix: "Mandated 1/60s fixed-timestep accumulator clamping in rules.md with boundary checks.",
  },
  {
    area: "Enterprise API Schema Mapping",
    plausible: "Unified JSON payload connecting LMS and simulation endpoints.",
    defect:
      "Synthesized user-ID keys and completion enums absent from live vendor REST contracts.",
    fix: "Audited raw specs and enforced strict separation between verified fields and assumptions.",
  },
  {
    area: "Simulation Scoring Rubrics",
    plausible: "Fluent conversational evaluation prompts for learner roleplays.",
    defect:
      "Rewarded surface politeness tokens while missing diagnostic and resolution accuracy.",
    fix: "Anchored rubrics to observable behavioral criteria mapped to the AGES learning model.",
  },
  {
    area: "Static Next.js Build Routing",
    plausible: "Client hooks mixed into server layouts compiled locally without warnings.",
    defect:
      "Triggered hydration mismatches and broken metadata on static CDN deployment.",
    fix: "Isolated 'use client' leaf boundaries and enforced pre-merge static build verification.",
  },
];

function SectionIndexBadge({
  index,
  label,
}: {
  index: string;
  label: string;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3 py-1 font-mono text-xs font-bold text-[#2563EB]">
      <span className="inline-flex h-5 min-w-[22px] items-center justify-center rounded-full bg-[#2563EB] px-1.5 text-[10px] text-[#FFFFFF]">
        {index}
      </span>
      <span className="uppercase tracking-wider">{label}</span>
    </div>
  );
}

export default function Portfolio() {
  const [activeSpec, setActiveSpec] = useState<number | null>(null);
  const [activeDomain, setActiveDomain] = useState(0);
  const [activeAudit, setActiveAudit] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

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
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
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

  return (
    <div className="relative min-h-screen bg-[#FFFFFF] text-[#111111]">
      {/* ──────────────────────────────────────────────────────── */}
      {/* STICKY EDITORIAL NAVIGATION BAR WITH ACTIVE SCROLL-SPY   */}
      {/* ──────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-[#FFFFFF]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a
            href="#overview"
            className="flex items-center gap-3 text-sm font-bold tracking-tight text-[#111111] hover:text-[#2563EB] transition-colors"
          >
            <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#111111]">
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
            className="hidden md:flex items-center gap-6 font-mono text-xs text-[#52525B]"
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
                      ? "text-[#2563EB] font-bold"
                      : "hover:text-[#111111]"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#2563EB]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-4 py-1.5 font-mono text-xs font-bold text-[#FFFFFF] hover:bg-[#2563EB] transition-colors"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume PDF</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-nav"
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FFFFFF] text-[#52525B] hover:border-[#111111] hover:text-[#111111] transition-colors"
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
            className="md:hidden border-t border-[#E5E7EB] bg-[#FFFFFF] px-6 py-4"
          >
            <div className="grid grid-cols-2 gap-2 font-mono text-xs text-[#52525B]">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMobileNavOpen(false)}
                    className={`rounded-xl border px-3 py-2 transition-colors ${
                      isActive
                        ? "border-[#2563EB]/30 bg-[#EFF6FF] text-[#2563EB] font-bold"
                        : "border-[#E5E7EB] bg-[#F8F9FA] hover:border-[#111111] hover:text-[#111111]"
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

      <main>
        {/* ──────────────────────────────────────────────────────── */}
        {/* BAND 01 (#FFFFFF): HERO & TYPING ROLE POSITIONING        */}
        {/* ──────────────────────────────────────────────────────── */}
        <div className="bg-[#FFFFFF] py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-6">
            <HeroSpotlight>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="max-w-4xl space-y-6"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#2563EB]">
                    <span className="h-2 w-2 rounded-full bg-[#2563EB] animate-pulse" />
                    <span>ENTERPRISE LEARNING TECHNOLOGY &amp; AI PRODUCT CONSULTANT</span>
                  </div>
                </div>

                {/* Live Cycling Typing Role Pill */}
                <div>
                  <TypingRoleText />
                </div>

                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] leading-[1.1]">
                  Architecting AI-orchestrated products and{" "}
                  <span className="text-[#2563EB]">governed learning systems</span>{" "}
                  that scale.
                </h1>

                <p className="max-w-2xl text-base sm:text-lg text-[#52525B] leading-relaxed">
                  Strategic advisor and hands-on systems architect—turning ambiguous platform decisions, learning science, and local AI workflows into verifiable prototypes and decision-ready operating models.
                </p>

                {/* Primary CTA Strip */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <motion.a
                    whileHover={{ y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    href="mailto:dcrxz@pm.me"
                    className="cta-focus-ring inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 font-sans text-sm font-bold text-[#FFFFFF] hover:bg-[#2563EB] transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>dcrxz@pm.me</span>
                  </motion.a>

                  <motion.button
                    whileHover={{ y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#FFFFFF] px-5 py-3 font-mono text-xs font-bold text-[#111111] shadow-mobbin hover:border-[#111111] transition-colors"
                  >
                    <FileText className="h-4 w-4 text-[#2563EB]" />
                    <span>PREVIEW RESUME (PDF)</span>
                  </motion.button>

                  <motion.a
                    whileHover={{ y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    href="https://github.com/dcrxz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-5 py-3 font-sans text-sm font-medium text-[#52525B] hover:border-[#111111] hover:text-[#111111] transition-colors"
                  >
                    <GitBranch className="h-3.5 w-3.5 text-[#2563EB]" />
                    <span>github.com/dcrxz</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </motion.a>
                </div>
              </motion.div>
            </HeroSpotlight>
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────── */}
        {/* BAND 02 (#F8F9FA): SCROLLING FRAMEWORK SHOWCASE RAIL     */}
        {/* ──────────────────────────────────────────────────────── */}
        <div className="border-y border-[#E5E7EB] bg-[#F8F9FA] py-12">
          <div className="mx-auto max-w-6xl px-6">
            <ScrollingMarquee />
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────── */}
        {/* BAND 03 (#FFFFFF): SECTION 01 — 2D TRAVERSAL DEMO        */}
        {/* ──────────────────────────────────────────────────────── */}
        <div className="bg-[#FFFFFF] py-20">
          <motion.section
            id="builds"
            {...FADE_UP}
            className="mx-auto max-w-6xl px-6 scroll-mt-24 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2.5">
                <SectionIndexBadge
                  index="01"
                  label="Spec-Driven Interactive Build"
                />
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                  Minimalist 2D Traversal Prototype
                </h2>
                <p className="text-sm text-[#52525B]">
                  1/60s fixed-timestep HTML5 engine with elemental boots—governed by a tri-spec markdown contract.
                </p>
              </div>

              <motion.a
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                href="https://play.dcrxz.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-focus-ring inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 font-mono text-xs font-bold text-[#FFFFFF] hover:bg-[#2563EB] transition-colors shrink-0"
              >
                <Play className="h-3.5 w-3.5" />
                <span>PLAY LIVE BUILD</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            </div>

            {/* Primary Full-Width 16:9 Muted Looped Demo Video */}
            <TraversalMiniCanvas />

            {/* Compact Horizontal Tri-Spec Governance Pill Strip */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#111111]">
                  <FileCode2 className="h-4 w-4 text-[#2563EB]" />
                  <span>TRI-SPEC AGENT GOVERNANCE</span>
                </div>
                <span className="font-mono text-[11px] text-[#52525B]">
                  Click a spec pill to inspect guardrails
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {TRI_SPECS.map((spec, idx) => {
                  const isOpen = activeSpec === idx;
                  return (
                    <motion.button
                      key={spec.file}
                      whileHover={{ y: -4 }}
                      transition={{ type: "spring", stiffness: 360, damping: 26 }}
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setActiveSpec(isOpen ? null : idx)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left font-mono text-xs transition ${
                        isOpen
                          ? "border-[#2563EB] bg-[#EFF6FF] text-[#111111] shadow-mobbin"
                          : "border-[#E5E7EB] bg-[#FFFFFF] text-[#111111] shadow-mobbin hover:border-[#111111]/30"
                      }`}
                    >
                      <div>
                        <div className="font-bold">{spec.file}</div>
                        <div className="text-[10px] text-[#52525B] mt-0.5">
                          {spec.tag}
                        </div>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 text-[#52525B] transition-transform ${
                          isOpen ? "rotate-180 text-[#2563EB]" : ""
                        }`}
                      />
                    </motion.button>
                  );
                })}
              </div>

              {activeSpec !== null && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-4 text-xs shadow-mobbin">
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                      {TRI_SPECS[activeSpec].file}
                      {" // Scope"}
                    </div>
                    <p className="text-[#111111] leading-relaxed">
                      {TRI_SPECS[activeSpec].summary}
                    </p>
                  </div>
                  <div className="md:border-l md:border-[#E5E7EB] md:pl-4">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#52525B] mb-1">
                      Verification Catch
                    </div>
                    <p className="text-[#52525B] leading-relaxed">
                      {TRI_SPECS[activeSpec].catchNote}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.section>
        </div>

        {/* ──────────────────────────────────────────────────────── */}
        {/* BAND 04 (#F8F9FA): SECTION 02 — ENTERPRISE GOVERNANCE    */}
        {/* ──────────────────────────────────────────────────────── */}
        <div className="border-y border-[#E5E7EB] bg-[#F8F9FA] py-20">
          <motion.section
            id="enterprise"
            {...FADE_UP}
            className="mx-auto max-w-6xl px-6 scroll-mt-24 space-y-6"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-2.5">
                <SectionIndexBadge
                  index="02"
                  label="Enterprise Learning Innovation & Governance"
                />
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                  Systems Upstream of Training Delivery
                </h2>
                <p className="text-sm text-[#52525B]">
                  Governed migrations, controlled pilots, and field-level API/AI controls—sanitized for public review.
                </p>
              </div>

              {/* Scannable Metric Pills */}
              <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                <span className="rounded-full border border-[#E5E7EB] bg-[#FFFFFF] px-3.5 py-1.5 text-[#111111] font-bold shadow-mobbin">
                  17-Artifact SOP
                </span>
                <span className="rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3.5 py-1.5 text-[#2563EB] font-bold">
                  6Es + AGES
                </span>
                <span className="rounded-full border border-[#E5E7EB] bg-[#FFFFFF] px-3.5 py-1.5 text-[#111111] font-bold shadow-mobbin">
                  Scale / Iterate / Stop
                </span>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-emerald-700 font-bold">
                  Bronze Industry Award
                </span>
              </div>
            </div>

            {/* Visual-First Advisory Explorer (67% SVG Diagram + 33% Progressive Disclosure) */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 shadow-mobbin space-y-5">
              <div className="flex flex-wrap gap-2 border-b border-[#E5E7EB] pb-4">
                {ENTERPRISE_DOMAINS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveDomain(idx)}
                    className={`rounded-full px-4 py-2 font-mono text-xs transition ${
                      activeDomain === idx
                        ? "bg-[#111111] text-[#FFFFFF] font-bold"
                        : "border border-[#E5E7EB] bg-[#F8F9FA] text-[#52525B] hover:border-[#111111] hover:text-[#111111]"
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

                {/* Compact 33% Executive Brief, Collapsible Details & Balanced Asset Placeholder */}
                <div className="lg:col-span-4 space-y-3">
                  <h3 className="text-lg font-bold text-[#111111] leading-snug">
                    {ENTERPRISE_DOMAINS[activeDomain].headline}
                  </h3>

                  <div className="rounded-xl border border-[#2563EB]/20 bg-[#EFF6FF] p-3.5">
                    <span className="font-mono text-[10px] font-bold uppercase text-[#2563EB]">
                      Verified Outcome
                    </span>
                    <p className="text-xs text-[#111111] mt-1 leading-relaxed">
                      {ENTERPRISE_DOMAINS[activeDomain].outcome}
                    </p>
                  </div>

                  <details className="group rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-3.5">
                    <summary className="flex cursor-pointer list-none items-center justify-between font-mono text-xs font-bold text-[#111111]">
                      <span className="inline-flex items-center gap-1.5">
                        <Layers className="h-3.5 w-3.5 text-[#2563EB]" />
                        <span>
                          Reusable Artifacts (
                          {ENTERPRISE_DOMAINS[activeDomain].artifacts.length})
                        </span>
                      </span>
                      <ChevronDown className="h-4 w-4 text-[#52525B] transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="mt-3 space-y-2 border-t border-[#E5E7EB] pt-3">
                      {ENTERPRISE_DOMAINS[activeDomain].artifacts.map(
                        (artifact) => (
                          <li
                            key={artifact}
                            className="flex items-start gap-2 text-xs text-[#52525B]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2563EB] mt-0.5" />
                            <span>{artifact}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </details>

                  <details className="group rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-3.5">
                    <summary className="flex cursor-pointer list-none items-center justify-between font-mono text-xs font-bold text-[#52525B] hover:text-[#111111]">
                      <span>Context &amp; Execution Brief</span>
                      <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="mt-3 space-y-2.5 border-t border-[#E5E7EB] pt-3 text-xs">
                      <div>
                        <div className="font-mono text-[10px] font-bold uppercase text-[#52525B]">
                          Friction
                        </div>
                        <p className="text-[#111111] mt-0.5">
                          {ENTERPRISE_DOMAINS[activeDomain].problem}
                        </p>
                      </div>
                      <div>
                        <div className="font-mono text-[10px] font-bold uppercase text-[#52525B]">
                          Advisory Execution
                        </div>
                        <p className="text-[#111111] mt-0.5">
                          {ENTERPRISE_DOMAINS[activeDomain].execution}
                        </p>
                      </div>
                    </div>
                  </details>

                  {/* Balanced Case-Study Media Placeholder */}
                  <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#D1D5DB] bg-[#F8F9FA] px-4 py-5 text-center">
                    <ImageIcon className="h-4 w-4 text-[#2563EB]/70" />
                    <span className="font-mono text-[10px] leading-snug text-[#52525B]">
                      [ASSET PLACEHOLDER: Replace with high-res capture / diagram later]
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Collapsible Skeptical Verification Log ("What AI Got Wrong") */}
            <details className="group rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-5 shadow-mobbin">
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#2563EB]">
                    AI Audit Log
                  </span>
                  <span className="text-sm sm:text-base font-bold text-[#111111]">
                    What AI Got Wrong — 4 Verified Failure Modes
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-[#52525B] group-hover:text-[#2563EB] transition">
                  <span>Inspect diffs</span>
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                </span>
              </summary>

              <div className="mt-5 space-y-4 border-t border-[#E5E7EB] pt-4">
                <div className="flex flex-wrap gap-2">
                  {AI_AUDIT_LOG.map((entry, idx) => (
                    <button
                      key={entry.area}
                      type="button"
                      onClick={() => setActiveAudit(idx)}
                      className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
                        activeAudit === idx
                          ? "border-[#111111] bg-[#111111] text-[#FFFFFF] font-bold"
                          : "border-[#E5E7EB] bg-[#F8F9FA] text-[#52525B] hover:text-[#111111]"
                      }`}
                    >
                      {entry.area}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-4 space-y-1">
                    <div className="font-mono text-[10px] font-bold text-[#52525B]">
                      01 // PLAUSIBLE AI OUTPUT
                    </div>
                    <p className="text-xs text-[#111111]">
                      {AI_AUDIT_LOG[activeAudit].plausible}
                    </p>
                  </div>
                  <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 space-y-1">
                    <div className="font-mono text-[10px] font-bold text-rose-700">
                      02 // CRITICAL DEFECT CAUGHT
                    </div>
                    <p className="text-xs text-[#111111]">
                      {AI_AUDIT_LOG[activeAudit].defect}
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-1">
                    <div className="font-mono text-[10px] font-bold text-emerald-700">
                      03 // ENGINEERING &amp; SPEC FIX
                    </div>
                    <p className="text-xs text-[#111111]">
                      {AI_AUDIT_LOG[activeAudit].fix}
                    </p>
                  </div>
                </div>
              </div>
            </details>
          </motion.section>
        </div>

        {/* ──────────────────────────────────────────────────────── */}
        {/* BAND 05 (#FFFFFF): SECTION 03 — SOVEREIGN AI STACK       */}
        {/* ──────────────────────────────────────────────────────── */}
        <div className="bg-[#FFFFFF] py-20">
          <motion.section
            id="infrastructure"
            {...FADE_UP}
            className="mx-auto max-w-6xl px-6 scroll-mt-24 space-y-6"
          >
            <div className="space-y-2.5">
              <SectionIndexBadge
                index="03"
                label="Sovereign Local Infrastructure"
              />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                Self-Hosted AI &amp; Observability Stack
              </h2>
              <p className="text-sm text-[#52525B]">
                Containerized Linux home-lab for local LLM inference, span tracing, and zero-trust automation.
              </p>
            </div>

            <AiStackTopology />
          </motion.section>
        </div>

        {/* ──────────────────────────────────────────────────────── */}
        {/* BAND 06 (#F8F9FA): DIRECT CONNECTION / LET'S CONNECT     */}
        {/* ──────────────────────────────────────────────────────── */}
        <div className="border-y border-[#E5E7EB] bg-[#F8F9FA] py-20">
          <motion.section
            id="contact"
            {...FADE_UP}
            className="mx-auto max-w-6xl px-6 scroll-mt-24"
          >
            <div className="rounded-3xl border border-[#E5E7EB] bg-[#FFFFFF] p-7 sm:p-10 shadow-mobbin grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8 space-y-4">
                <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                  Direct Connection // Let&apos;s Connect
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                  Let&apos;s turn complex problems into dependable systems.
                </h2>
                <p className="max-w-xl text-sm text-[#52525B]">
                  Available for advisory conversations on enterprise learning technology, AI product orchestration, and governed pilot architecture.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <motion.a
                    whileHover={{ y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    href="mailto:dcrxz@pm.me"
                    className="cta-focus-ring inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-2.5 font-sans text-sm font-bold text-[#FFFFFF] hover:bg-[#2563EB] transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>dcrxz@pm.me</span>
                  </motion.a>

                  <motion.button
                    whileHover={{ y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#FFFFFF] px-5 py-2.5 font-mono text-xs font-bold text-[#111111] hover:border-[#111111] transition-colors"
                  >
                    <FileText className="h-4 w-4 text-[#2563EB]" />
                    <span>PREVIEW RESUME PDF</span>
                  </motion.button>

                  <a
                    href="https://github.com/dcrxz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-4 py-2.5 font-sans text-sm font-medium text-[#52525B] hover:border-[#111111] hover:text-[#111111] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/cruzde/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-4 py-2.5 font-sans text-sm font-medium text-[#52525B] hover:border-[#111111] hover:text-[#111111] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="md:col-span-4 flex justify-start md:justify-end">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 360, damping: 26 }}
                  className="relative aspect-square w-52 sm:w-60 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] shadow-mobbin"
                >
                  <img
                    src="/images/profile-image.jpg"
                    alt="Darwin Ernest Cruz"
                    className="h-full w-full object-cover grayscale contrast-105"
                  />
                </motion.div>
              </div>
            </div>
          </motion.section>
        </div>

        {/* ──────────────────────────────────────────────────────── */}
        {/* BAND 07 (#FFFFFF): PERSONAL CHAPTER + SECTION 04 AUDIO   */}
        {/* ──────────────────────────────────────────────────────── */}
        <div className="bg-[#FFFFFF] py-20">
          <div className="mx-auto max-w-6xl px-6 space-y-12">
            {/* Personal Chapter Divider */}
            <div
              aria-label="Personal creative and endurance section divider"
              className="flex items-center gap-4"
            >
              <span className="h-px flex-1 bg-[#E5E7EB]" aria-hidden="true" />
              <span className="rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[#52525B]">
                {"// BEYOND WORK — CREATIVE & ENDURANCE SYSTEMS"}
              </span>
              <span className="h-px flex-1 bg-[#E5E7EB]" aria-hidden="true" />
            </div>

            <motion.section
              id="audio"
              {...FADE_UP}
              className="scroll-mt-24 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2.5">
                  <SectionIndexBadge index="04" label="Inner Peace Station" />
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                    Automated Multimedia Pipeline
                  </h2>
                  <p className="text-sm text-[#52525B]">
                    Affirmation-driven reggae-dubstep pipeline combining structured LLM cadence specs and -14 LUFS mastering.
                  </p>
                </div>

                <motion.a
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  href="https://youtube.com/@dcrxz001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 font-mono text-xs font-bold text-[#FFFFFF] hover:bg-[#2563EB] transition-colors shrink-0"
                >
                  <Music className="h-3.5 w-3.5" />
                  <span>YOUTUBE CHANNEL</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </motion.a>
              </div>

              <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                <span className="rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-1.5 text-[#111111]">
                  <strong className="text-[#2563EB]">01.</strong> Cadence Prompt Spec
                </span>
                <span className="rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-1.5 text-[#111111]">
                  <strong className="text-[#2563EB]">02.</strong> yt-dlp + FFmpeg (-14 LUFS)
                </span>
                <span className="rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-1.5 text-[#111111]">
                  <strong className="text-[#2563EB]">03.</strong> MusicBrainz Picard ID3
                </span>
              </div>

              <InnerPeacePlayer />
            </motion.section>
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────── */}
        {/* BAND 08 (#F8F9FA): SECTION 05 — ENDURANCE TELEMETRY      */}
        {/* ──────────────────────────────────────────────────────── */}
        <div className="border-t border-[#E5E7EB] bg-[#F8F9FA] py-20">
          <motion.section
            id="endurance"
            {...FADE_UP}
            className="mx-auto max-w-6xl px-6 scroll-mt-24 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2.5">
                <SectionIndexBadge
                  index="05"
                  label="Endurance Telemetry & 80/20 Discipline"
                />
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                  Systems Beyond the Screen
                </h2>
                <p className="text-sm text-[#52525B]">
                  Polarized periodization, threshold pacing, and measurable endurance blocks.
                </p>
              </div>

              <motion.a
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                href="https://strava.app.link/3e5EXW1MT7b"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 font-mono text-xs font-bold text-[#FFFFFF] hover:bg-[#2563EB] transition-colors shrink-0"
              >
                <Activity className="h-3.5 w-3.5" />
                <span>STRAVA LOG</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            </div>

            <EnduranceTelemetry />
          </motion.section>
        </div>
      </main>

      {/* Minimal Editorial Footer */}
      <footer className="border-t border-[#E5E7EB] bg-[#FFFFFF] py-8 text-center font-mono text-xs text-[#52525B]">
        © 2026 Darwin Ernest Cruz · Deployed on Cloudflare
      </footer>

      {/* Reusable Client-Side Resume Preview Modal */}
      <ResumePreviewModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
