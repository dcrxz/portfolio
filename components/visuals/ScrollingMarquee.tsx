"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";

interface FrameworkCard {
  index: string;
  title: string;
  category: string;
  summary: string;
  tags: string[];
  href: string;
}

const FRAMEWORK_CARDS: FrameworkCard[] = [
  {
    index: "01",
    title: "AGES",
    category: "LEARNING SCIENCE",
    summary:
      "Attention, Generation, Emotion, and Spacing anchored into observable behavioral scoring rubrics.",
    tags: ["Cognitive Model", "Rubric Design"],
    href: "#enterprise",
  },
  {
    index: "02",
    title: "6Es",
    category: "PLATFORM EVALUATION",
    summary:
      "Structured enterprise evaluation rubric separating glossy vendor demos from operational readiness.",
    tags: ["Pilot Gate", "Scale / Iterate / Stop"],
    href: "#enterprise",
  },
  {
    index: "03",
    title: "Tri-Spec Governance",
    category: "AGENT ENGINEERING",
    summary:
      "Decoupled rules.md, gdd.md, and progress.md contracts keeping autonomous code changes deterministic.",
    tags: ["1/60s Physics", "Rollback-Safe"],
    href: "#builds",
  },
  {
    index: "04",
    title: "Ollama + Langfuse",
    category: "SOVEREIGN AI STACK",
    summary:
      "Zero-trust WireGuard mesh with on-premise LLM inference, OpenTelemetry spans, and rubric evals.",
    tags: ["Docker Compose", "Zero Leakage"],
    href: "#infrastructure",
  },
  {
    index: "05",
    title: "80/20 Endurance",
    category: "SYSTEMS DISCIPLINE",
    summary:
      "Polarized aerobic periodization, threshold pacing, and 16-week multi-sport conditioning blocks.",
    tags: ["42.2 km", "117-Hr Build"],
    href: "#endurance",
  },
];

function ShowcaseTile({ card }: { card: FrameworkCard }) {
  return (
    <motion.a
      href={card.href}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 360, damping: 26 }}
      className="group flex w-[310px] sm:w-[340px] shrink-0 flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-4 shadow-mobbin hover:border-[#111111]/25 hover:shadow-mobbin-hover transition-colors"
    >
      {/* Card Top Index + Category Badge */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 min-w-[28px] items-center justify-center rounded-full bg-[#EFF6FF] px-2 font-mono text-[11px] font-bold text-[#2563EB]">
            {card.index}
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
            {card.category}
          </span>
        </div>
        <ArrowUpRight className="h-3.5 w-3.5 text-[#52525B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]" />
      </div>

      {/* Styled Asset Placeholder Frame */}
      <div className="my-3.5 flex h-28 flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#D1D5DB] bg-[#F8F9FA] px-4 text-center">
        <ImageIcon className="h-4 w-4 text-[#2563EB]/70" />
        <span className="font-mono text-[10px] leading-snug text-[#52525B]">
          [ASSET PLACEHOLDER: Replace with high-res capture / diagram later]
        </span>
      </div>

      {/* Framework Title + Summary */}
      <div className="space-y-1.5">
        <h3 className="font-sans text-base font-bold tracking-tight text-[#111111] group-hover:text-[#2563EB] transition-colors">
          {card.title}
        </h3>
        <p className="text-xs leading-relaxed text-[#52525B] line-clamp-2">
          {card.summary}
        </p>
      </div>

      {/* Footer Tags */}
      <div className="mt-3.5 flex flex-wrap gap-1.5 pt-2 border-t border-[#E5E7EB]">
        {card.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#2563EB]"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.a>
  );
}

export default function ScrollingMarquee() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
            FRAMEWORK RAIL
          </span>
          <span className="font-sans text-xs sm:text-sm font-medium text-[#52525B]">
            Core operating models &amp; interactive artifact cards
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#52525B]">
          Hover or focus to pause
        </span>
      </div>

      <div className="mobbin-marquee-viewport relative overflow-hidden py-2">
        {/* Crisp Edge Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-[#F8F9FA] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-[#F8F9FA] to-transparent"
        />

        <div className="mobbin-marquee-track gap-4 pr-4">
          {FRAMEWORK_CARDS.map((card) => (
            <ShowcaseTile key={`a-${card.index}`} card={card} />
          ))}
          {FRAMEWORK_CARDS.map((card) => (
            <ShowcaseTile key={`b-${card.index}`} card={card} />
          ))}
        </div>
      </div>
    </div>
  );
}
