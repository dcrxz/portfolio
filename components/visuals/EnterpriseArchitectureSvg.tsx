"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export type EnterpriseDomainId = "migration" | "pilots" | "analytics";

interface DiagramNode {
  id: string;
  title: string;
  tag: string;
  detail: string;
}

const DOMAIN_NODES: Record<EnterpriseDomainId, DiagramNode[]> = {
  migration: [
    {
      id: "sso",
      title: "01. Identity / SSO",
      tag: "ACCESS GATE",
      detail:
        "SAML/OIDC federation, allowlist verification, and least-privilege role mapping before tenant provisioning.",
    },
    {
      id: "uat",
      title: "02. API / UAT",
      tag: "PARITY GATE",
      detail:
        "End-to-end completion payload verification, reporting parity checks, and defect triage sign-off.",
    },
    {
      id: "dryrun",
      title: "03. Facilitator Dry-Run",
      tag: "OPS READINESS",
      detail:
        "Live cohort simulation validating runbooks, escalation paths, and support desk handoff scripts.",
    },
    {
      id: "cutover",
      title: "04. Cutover & Rollback",
      tag: "RELEASE GATE",
      detail:
        "Go/no-go checkpoint with explicit rollback triggers separating reporting dependencies from launch.",
    },
  ],
  pilots: [
    {
      id: "evidence",
      title: "Cohort Evidence Gate",
      tag: "CONTROLLED PILOT",
      detail:
        "Structured baseline vs. pilot cohorts measuring completion fidelity, facilitator load, and privacy compliance.",
    },
    {
      id: "scale",
      title: "Scale",
      tag: "EXPAND",
      detail:
        "Criteria met across security, adoption, and learning efficacy—approved for phased enterprise rollout.",
    },
    {
      id: "iterate",
      title: "Iterate",
      tag: "REFINE",
      detail:
        "Promising learner signal but operational friction detected—scoped for targeted UX or rubric adjustment.",
    },
    {
      id: "stop",
      title: "Stop",
      tag: "SUNSET",
      detail:
        "Fails security, cost-to-impact, or retention thresholds—decommissioned cleanly before multi-year lock-in.",
    },
    {
      id: "ages",
      title: "6Es + AGES Alignment",
      tag: "LEARNING SCIENCE",
      detail:
        "Attention, Generation, Emotion, and Spacing anchored against 6Es platform evaluation rubrics.",
    },
  ],
  analytics: [
    {
      id: "lms",
      title: "LMS Event",
      tag: "SOURCE PAYLOAD",
      detail:
        "Normalized enrollment, cohort assignment, and launch events emitted via versioned webhook schemas.",
    },
    {
      id: "gate",
      title: "Schema & Privacy Gate",
      tag: "VALIDATION",
      detail:
        "Strict contract validation stripping PII, enforcing consent flags, and rejecting unverified vendor enums.",
    },
    {
      id: "sim",
      title: "Simulation Engine",
      tag: "PRACTICE RUNTIME",
      detail:
        "Behavioral rubric scoring mapped to observable diagnostic and resolution competencies.",
    },
    {
      id: "store",
      title: "Analytics Store",
      tag: "BI & REPORTING",
      detail:
        "Auditable completion, license rotation, and usage-exception tables powering executive dashboards.",
    },
  ],
};

interface EnterpriseArchitectureSvgProps {
  domainId: EnterpriseDomainId;
}

export default function EnterpriseArchitectureSvg({
  domainId,
}: EnterpriseArchitectureSvgProps) {
  const [selectedId, setSelectedId] = useState<string>("");
  const nodes = DOMAIN_NODES[domainId];
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  return (
    <div className="space-y-3 border-t border-white/10 pt-4">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-neutral-400">
        <span>Interactive Architecture Flow</span>
        <span className="text-brand-primary">Click nodes to inspect</span>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#050608] p-2">
        {domainId === "migration" && (
          <svg
            viewBox="0 0 460 170"
            className="w-full h-auto"
            role="img"
            aria-label="4-Gate Launch Swimlane architecture diagram"
          >
            {/* Swimlane Guide */}
            <line
              x1="30"
              y1="86"
              x2="430"
              y2="86"
              stroke="rgba(255,255,255,0.10)"
              strokeWidth="2"
            />
            <motion.line
              x1="30"
              y1="86"
              x2="430"
              y2="86"
              stroke="#6bebff"
              strokeWidth="2"
              strokeDasharray="6 10"
              animate={{ strokeDashoffset: [32, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            />

            {[
              { id: "sso", x: 16, label: "Identity", sub: "SSO / Roles", color: "#6bebff" },
              { id: "uat", x: 126, label: "API / UAT", sub: "Parity Check", color: "#578cd6" },
              { id: "dryrun", x: 236, label: "Dry-Run", sub: "Ops Readiness", color: "#f9cefb" },
              { id: "cutover", x: 346, label: "Cutover", sub: "& Rollback", color: "#34d399" },
            ].map((gate, idx) => {
              const isSelected = activeNode.id === gate.id;
              return (
                <g
                  key={gate.id}
                  onClick={() => setSelectedId(gate.id)}
                  className="cursor-pointer"
                >
                  <text
                    x={gate.x + 48}
                    y="38"
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.45)"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    GATE 0{idx + 1}
                  </text>
                  <rect
                    x={gate.x}
                    y="52"
                    width="96"
                    height="68"
                    rx="10"
                    fill={isSelected ? "rgba(107,235,255,0.12)" : "rgba(255,255,255,0.03)"}
                    stroke={isSelected ? gate.color : "rgba(255,255,255,0.16)"}
                    strokeWidth={isSelected ? "1.6" : "1"}
                  />
                  <circle cx={gate.x + 14} cy="68" r="3.5" fill={gate.color} />
                  <text
                    x={gate.x + 48}
                    y="87"
                    textAnchor="middle"
                    fill="#F5F5F5"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="sans-serif"
                  >
                    {gate.label}
                  </text>
                  <text
                    x={gate.x + 48}
                    y="104"
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.55)"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {gate.sub}
                  </text>
                </g>
              );
            })}

            <text
              x="230"
              y="152"
              textAnchor="middle"
              fill="rgba(255,255,255,0.38)"
              fontSize="9"
              fontFamily="monospace"
            >
              17-ARTIFACT GOVERNANCE SWIMLANE · ZERO UNGATED CUTOVERS
            </text>
          </svg>
        )}

        {domainId === "pilots" && (
          <svg
            viewBox="0 0 460 185"
            className="w-full h-auto"
            role="img"
            aria-label="Scale Iterate Stop decision tree and 6Es AGES alignment diagram"
          >
            {/* Decision Branches */}
            <motion.path
              d="M 144 68 C 195 68, 200 32, 250 32"
              fill="none"
              stroke="#34d399"
              strokeWidth="1.5"
              strokeDasharray="5 7"
              animate={{ strokeDashoffset: [24, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 144 68 L 250 68"
              fill="none"
              stroke="#6bebff"
              strokeWidth="1.5"
              strokeDasharray="5 7"
              animate={{ strokeDashoffset: [24, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 144 68 C 195 68, 200 104, 250 104"
              fill="none"
              stroke="#fb7185"
              strokeWidth="1.5"
              strokeDasharray="5 7"
              animate={{ strokeDashoffset: [24, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            />

            {/* Root Cohort Gate */}
            <g onClick={() => setSelectedId("evidence")} className="cursor-pointer">
              <rect
                x="14"
                y="40"
                width="130"
                height="56"
                rx="10"
                fill={
                  activeNode.id === "evidence"
                    ? "rgba(107,235,255,0.12)"
                    : "rgba(255,255,255,0.03)"
                }
                stroke={
                  activeNode.id === "evidence"
                    ? "#6bebff"
                    : "rgba(255,255,255,0.18)"
                }
                strokeWidth="1.5"
              />
              <text
                x="79"
                y="63"
                textAnchor="middle"
                fill="#F5F5F5"
                fontSize="11"
                fontWeight="700"
              >
                Pilot Evidence
              </text>
              <text
                x="79"
                y="80"
                textAnchor="middle"
                fill="#6bebff"
                fontSize="9"
                fontFamily="monospace"
              >
                COHORT GATE
              </text>
            </g>

            {/* 3 Outcomes */}
            {[
              { id: "scale", y: 16, label: "SCALE", sub: "Approved Rollout", color: "#34d399" },
              { id: "iterate", y: 52, label: "ITERATE", sub: "Targeted Fix", color: "#6bebff" },
              { id: "stop", y: 88, label: "STOP", sub: "Clean Sunset", color: "#fb7185" },
            ].map((branch) => {
              const isSelected = activeNode.id === branch.id;
              return (
                <g
                  key={branch.id}
                  onClick={() => setSelectedId(branch.id)}
                  className="cursor-pointer"
                >
                  <rect
                    x="250"
                    y={branch.y}
                    width="196"
                    height="30"
                    rx="8"
                    fill={isSelected ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.025)"}
                    stroke={isSelected ? branch.color : "rgba(255,255,255,0.14)"}
                    strokeWidth={isSelected ? "1.5" : "1"}
                  />
                  <circle cx="266" cy={branch.y + 15} r="3.5" fill={branch.color} />
                  <text
                    x="278"
                    y={branch.y + 18}
                    fill="#F5F5F5"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {branch.label}
                  </text>
                  <text
                    x="434"
                    y={branch.y + 18}
                    textAnchor="end"
                    fill="rgba(255,255,255,0.55)"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {branch.sub}
                  </text>
                </g>
              );
            })}

            {/* Bottom 6Es / AGES Node Bar */}
            <g onClick={() => setSelectedId("ages")} className="cursor-pointer">
              <rect
                x="14"
                y="136"
                width="432"
                height="34"
                rx="8"
                fill={
                  activeNode.id === "ages"
                    ? "rgba(249,206,251,0.12)"
                    : "rgba(255,255,255,0.025)"
                }
                stroke={
                  activeNode.id === "ages"
                    ? "#f9cefb"
                    : "rgba(249,206,251,0.28)"
                }
                strokeWidth="1.2"
              />
              <text
                x="230"
                y="157"
                textAnchor="middle"
                fill="#f9cefb"
                fontSize="10"
                fontFamily="monospace"
              >
                6Es RUBRIC + AGES COGNITIVE MODEL (ATTENTION · GENERATION · EMOTION · SPACING)
              </text>
            </g>
          </svg>
        )}

        {domainId === "analytics" && (
          <svg
            viewBox="0 0 460 170"
            className="w-full h-auto"
            role="img"
            aria-label="Event-driven webhook data contract flow diagram"
          >
            {/* Animated Signal Pipe */}
            <line
              x1="40"
              y1="84"
              x2="420"
              y2="84"
              stroke="rgba(87,140,214,0.25)"
              strokeWidth="2"
            />
            <motion.line
              x1="40"
              y1="84"
              x2="420"
              y2="84"
              stroke="#f9cefb"
              strokeWidth="2"
              strokeDasharray="4 10"
              animate={{ strokeDashoffset: [28, 0] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: "linear" }}
            />

            {[
              { id: "lms", x: 14, label: "LMS Event", sub: "Webhook JSON", color: "#6bebff" },
              { id: "gate", x: 124, label: "Privacy Gate", sub: "Schema / PII", color: "#f9cefb" },
              { id: "sim", x: 234, label: "Sim Engine", sub: "Rubric Score", color: "#578cd6" },
              { id: "store", x: 344, label: "BI Store", sub: "Audit Tables", color: "#34d399" },
            ].map((node) => {
              const isSelected = activeNode.id === node.id;
              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedId(node.id)}
                  className="cursor-pointer"
                >
                  <rect
                    x={node.x}
                    y="48"
                    width="100"
                    height="72"
                    rx="10"
                    fill={isSelected ? "rgba(249,206,251,0.10)" : "rgba(255,255,255,0.03)"}
                    stroke={isSelected ? node.color : "rgba(255,255,255,0.16)"}
                    strokeWidth={isSelected ? "1.6" : "1"}
                  />
                  <circle cx={node.x + 14} cy="64" r="3.5" fill={node.color} />
                  <text
                    x={node.x + 50}
                    y="85"
                    textAnchor="middle"
                    fill="#F5F5F5"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x + 50}
                    y="104"
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.55)"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}

            <text
              x="230"
              y="150"
              textAnchor="middle"
              fill="rgba(255,255,255,0.38)"
              fontSize="9"
              fontFamily="monospace"
            >
              STRICT FIELD-LEVEL PAYLOAD PARITY · NO ASSUMED VENDOR ENUMS
            </text>
          </svg>
        )}
      </div>

      {/* Selected Node Spec Readout */}
      <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold text-brand-primary">
            {activeNode.title}
          </span>
          <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-neutral-300">
            {activeNode.tag}
          </span>
        </div>
        <p className="text-xs text-neutral-400 leading-relaxed">
          {activeNode.detail}
        </p>
      </div>
    </div>
  );
}
