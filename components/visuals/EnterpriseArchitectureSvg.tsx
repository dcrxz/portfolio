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
        "SAML/OIDC federation, allowlist verification, and least-privilege role mapping before provisioning.",
    },
    {
      id: "uat",
      title: "02. API / UAT",
      tag: "PARITY GATE",
      detail:
        "Completion payload verification, reporting parity checks, and defect triage sign-off.",
    },
    {
      id: "dryrun",
      title: "03. Facilitator Dry-Run",
      tag: "OPS READINESS",
      detail:
        "Live cohort simulation validating runbooks, escalation paths, and support handoff scripts.",
    },
    {
      id: "cutover",
      title: "04. Cutover & Rollback",
      tag: "RELEASE GATE",
      detail:
        "Go/no-go checkpoint with rollback triggers separating reporting dependencies from launch.",
    },
  ],
  pilots: [
    {
      id: "evidence",
      title: "Cohort Evidence Gate",
      tag: "CONTROLLED PILOT",
      detail:
        "Baseline vs. pilot cohorts measuring completion fidelity, facilitator load, and privacy compliance.",
    },
    {
      id: "scale",
      title: "Scale",
      tag: "EXPAND",
      detail:
        "Criteria met across security, adoption, and learning efficacy—approved for phased rollout.",
    },
    {
      id: "iterate",
      title: "Iterate",
      tag: "REFINE",
      detail:
        "Strong learner signal with operational friction—scoped for targeted UX or rubric adjustment.",
    },
    {
      id: "stop",
      title: "Stop",
      tag: "SUNSET",
      detail:
        "Fails security, cost-to-impact, or retention thresholds—decommissioned before multi-year lock-in.",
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
        "Normalized enrollment, cohort assignment, and launch events emitted via versioned webhooks.",
    },
    {
      id: "gate",
      title: "Schema & Privacy Gate",
      tag: "VALIDATION",
      detail:
        "Contract validation stripping PII, enforcing consent flags, and rejecting unverified enums.",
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
        "Auditable completion, license rotation, and usage-exception tables powering executive views.",
    },
  ],
};

interface EnterpriseArchitectureSvgProps {
  domainId: EnterpriseDomainId;
}

const HORIZONTAL_GUTTERS = [
  { x1: 130, x2: 154 },
  { x1: 268, x2: 292 },
  { x1: 406, x2: 430 },
];

export default function EnterpriseArchitectureSvg({
  domainId,
}: EnterpriseArchitectureSvgProps) {
  const [selectedId, setSelectedId] = useState<string>("");
  const nodes = DOMAIN_NODES[domainId];
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-neutral-400">
        <span>Interactive Architecture Blueprint</span>
        <span className="text-brand-primary">Click nodes to inspect</span>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#050608] p-3 sm:p-4">
        {domainId === "migration" && (
          <svg
            viewBox="0 0 560 196"
            className="w-full h-auto"
            role="img"
            aria-label="4-Gate Launch Swimlane architecture diagram"
          >
            {/* Dedicated Gutter-Only Connectors (z-0 behind opaque nodes) */}
            <g>
              {HORIZONTAL_GUTTERS.map((seg, i) => (
                <g key={i}>
                  <line
                    x1={seg.x1}
                    y1="96"
                    x2={seg.x2}
                    y2="96"
                    stroke="var(--svg-line)"
                    strokeWidth="2"
                  />
                  <motion.line
                    x1={seg.x1}
                    y1="96"
                    x2={seg.x2}
                    y2="96"
                    stroke="var(--svg-primary)"
                    strokeWidth="2"
                    strokeDasharray="4 6"
                    animate={{ strokeDashoffset: [20, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  />
                  <circle cx={seg.x2} cy="96" r="2.5" fill="var(--svg-primary)" />
                </g>
              ))}
            </g>

            {/* Opaque Node Cards */}
            {[
              { id: "sso", x: 16, label: "Identity", sub: "SSO / Roles", color: "var(--svg-primary)" },
              { id: "uat", x: 154, label: "API / UAT", sub: "Parity Check", color: "var(--svg-secondary)" },
              { id: "dryrun", x: 292, label: "Dry-Run", sub: "Ops Readiness", color: "var(--svg-accent)" },
              { id: "cutover", x: 430, label: "Cutover", sub: "& Rollback", color: "var(--svg-emerald)" },
            ].map((gate, idx) => {
              const isSelected = activeNode.id === gate.id;
              return (
                <g
                  key={gate.id}
                  onClick={() => setSelectedId(gate.id)}
                  className="cursor-pointer"
                >
                  <text
                    x={gate.x + 57}
                    y="40"
                    textAnchor="middle"
                    fill="var(--svg-muted)"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    GATE 0{idx + 1}
                  </text>
                  <rect
                    x={gate.x}
                    y="56"
                    width="114"
                    height="80"
                    rx="12"
                    fill={
                      isSelected
                        ? "var(--svg-node-solid-active)"
                        : "var(--svg-node-solid-bg)"
                    }
                    stroke={isSelected ? gate.color : "var(--svg-node-border)"}
                    strokeWidth={isSelected ? "1.8" : "1.1"}
                  />
                  <circle cx={gate.x + 15} cy="74" r="3.5" fill={gate.color} />
                  <text
                    x={gate.x + 57}
                    y="98"
                    textAnchor="middle"
                    fill="var(--svg-text)"
                    fontSize="12.5"
                    fontWeight="700"
                    fontFamily="sans-serif"
                  >
                    {gate.label}
                  </text>
                  <text
                    x={gate.x + 57}
                    y="118"
                    textAnchor="middle"
                    fill="var(--svg-subtext)"
                    fontSize="9.5"
                    fontFamily="monospace"
                  >
                    {gate.sub}
                  </text>
                </g>
              );
            })}

            <text
              x="280"
              y="174"
              textAnchor="middle"
              fill="var(--svg-muted)"
              fontSize="10"
              fontFamily="monospace"
            >
              17-ARTIFACT GOVERNANCE SWIMLANE · ZERO UNGATED CUTOVERS
            </text>
          </svg>
        )}

        {domainId === "pilots" && (
          <svg
            viewBox="0 0 560 212"
            className="w-full h-auto"
            role="img"
            aria-label="Scale Iterate Stop decision tree and 6Es AGES alignment diagram"
          >
            {/* Dedicated Gutter Connectors between Root (x=180) and Branches (x=304) */}
            <g fill="none">
              <path
                d="M 180 78 C 236 78, 244 34, 304 34"
                stroke="var(--svg-line)"
                strokeWidth="2"
              />
              <motion.path
                d="M 180 78 C 236 78, 244 34, 304 34"
                stroke="var(--svg-emerald)"
                strokeWidth="2"
                strokeDasharray="5 7"
                animate={{ strokeDashoffset: [24, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />

              <path d="M 180 78 L 304 78" stroke="var(--svg-line)" strokeWidth="2" />
              <motion.path
                d="M 180 78 L 304 78"
                stroke="var(--svg-primary)"
                strokeWidth="2"
                strokeDasharray="5 7"
                animate={{ strokeDashoffset: [24, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />

              <path
                d="M 180 78 C 236 78, 244 122, 304 122"
                stroke="var(--svg-line)"
                strokeWidth="2"
              />
              <motion.path
                d="M 180 78 C 236 78, 244 122, 304 122"
                stroke="var(--svg-rose)"
                strokeWidth="2"
                strokeDasharray="5 7"
                animate={{ strokeDashoffset: [24, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />

              {/* Vertical Gutter Connector from Root Bottom (y=110) to 6Es Bar Top (y=158) */}
              <line
                x1="99"
                y1="110"
                x2="99"
                y2="158"
                stroke="var(--svg-line)"
                strokeWidth="1.5"
                strokeDasharray="3 4"
              />
            </g>

            {/* Opaque Root Card */}
            <g onClick={() => setSelectedId("evidence")} className="cursor-pointer">
              <rect
                x="18"
                y="46"
                width="162"
                height="64"
                rx="12"
                fill={
                  activeNode.id === "evidence"
                    ? "var(--svg-node-solid-active)"
                    : "var(--svg-node-solid-bg)"
                }
                stroke={
                  activeNode.id === "evidence"
                    ? "var(--svg-primary)"
                    : "var(--svg-node-border)"
                }
                strokeWidth="1.6"
              />
              <text
                x="99"
                y="74"
                textAnchor="middle"
                fill="var(--svg-text)"
                fontSize="13"
                fontWeight="700"
              >
                Pilot Evidence
              </text>
              <text
                x="99"
                y="93"
                textAnchor="middle"
                fill="var(--svg-primary)"
                fontSize="10"
                fontFamily="monospace"
              >
                COHORT GATE
              </text>
            </g>

            {/* Opaque Outcome Branch Cards */}
            {[
              { id: "scale", y: 16, label: "SCALE", sub: "Approved Rollout", color: "var(--svg-emerald)" },
              { id: "iterate", y: 60, label: "ITERATE", sub: "Targeted Fix", color: "var(--svg-primary)" },
              { id: "stop", y: 104, label: "STOP", sub: "Clean Sunset", color: "var(--svg-rose)" },
            ].map((branch) => {
              const isSelected = activeNode.id === branch.id;
              return (
                <g
                  key={branch.id}
                  onClick={() => setSelectedId(branch.id)}
                  className="cursor-pointer"
                >
                  <rect
                    x="304"
                    y={branch.y}
                    width="238"
                    height="36"
                    rx="10"
                    fill={
                      isSelected
                        ? "var(--svg-node-solid-active)"
                        : "var(--svg-node-solid-bg)"
                    }
                    stroke={isSelected ? branch.color : "var(--svg-node-border)"}
                    strokeWidth={isSelected ? "1.6" : "1.1"}
                  />
                  <circle cx="322" cy={branch.y + 18} r="4" fill={branch.color} />
                  <text
                    x="336"
                    y={branch.y + 22}
                    fill="var(--svg-text)"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {branch.label}
                  </text>
                  <text
                    x="526"
                    y={branch.y + 22}
                    textAnchor="end"
                    fill="var(--svg-subtext)"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {branch.sub}
                  </text>
                </g>
              );
            })}

            {/* Opaque Bottom 6Es / AGES Node Bar */}
            <g onClick={() => setSelectedId("ages")} className="cursor-pointer">
              <rect
                x="18"
                y="158"
                width="524"
                height="38"
                rx="10"
                fill={
                  activeNode.id === "ages"
                    ? "var(--svg-node-solid-active)"
                    : "var(--svg-node-solid-bg)"
                }
                stroke={
                  activeNode.id === "ages"
                    ? "var(--svg-accent)"
                    : "var(--svg-node-border)"
                }
                strokeWidth="1.4"
              />
              <text
                x="280"
                y="181"
                textAnchor="middle"
                fill="var(--svg-accent)"
                fontSize="10.5"
                fontFamily="monospace"
                fontWeight="700"
              >
                6Es RUBRIC + AGES COGNITIVE MODEL (ATTENTION · GENERATION · EMOTION · SPACING)
              </text>
            </g>
          </svg>
        )}

        {domainId === "analytics" && (
          <svg
            viewBox="0 0 560 196"
            className="w-full h-auto"
            role="img"
            aria-label="Event-driven webhook data contract flow diagram"
          >
            {/* Dedicated Gutter-Only Connectors (z-0 behind opaque nodes) */}
            <g>
              {HORIZONTAL_GUTTERS.map((seg, i) => (
                <g key={i}>
                  <line
                    x1={seg.x1}
                    y1="94"
                    x2={seg.x2}
                    y2="94"
                    stroke="var(--svg-line)"
                    strokeWidth="2"
                  />
                  <motion.line
                    x1={seg.x1}
                    y1="94"
                    x2={seg.x2}
                    y2="94"
                    stroke="var(--svg-accent)"
                    strokeWidth="2"
                    strokeDasharray="4 6"
                    animate={{ strokeDashoffset: [20, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  />
                  <circle cx={seg.x2} cy="94" r="2.5" fill="var(--svg-accent)" />
                </g>
              ))}
            </g>

            {/* Opaque Node Cards */}
            {[
              { id: "lms", x: 16, label: "LMS Event", sub: "Webhook JSON", color: "var(--svg-primary)" },
              { id: "gate", x: 154, label: "Privacy Gate", sub: "Schema / PII", color: "var(--svg-accent)" },
              { id: "sim", x: 292, label: "Sim Engine", sub: "Rubric Score", color: "var(--svg-secondary)" },
              { id: "store", x: 430, label: "BI Store", sub: "Audit Tables", color: "var(--svg-emerald)" },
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
                    y="54"
                    width="114"
                    height="80"
                    rx="12"
                    fill={
                      isSelected
                        ? "var(--svg-node-solid-active)"
                        : "var(--svg-node-solid-bg)"
                    }
                    stroke={isSelected ? node.color : "var(--svg-node-border)"}
                    strokeWidth={isSelected ? "1.8" : "1.1"}
                  />
                  <circle cx={node.x + 15} cy="72" r="3.5" fill={node.color} />
                  <text
                    x={node.x + 57}
                    y="96"
                    textAnchor="middle"
                    fill="var(--svg-text)"
                    fontSize="12.5"
                    fontWeight="700"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x + 57}
                    y="116"
                    textAnchor="middle"
                    fill="var(--svg-subtext)"
                    fontSize="9.5"
                    fontFamily="monospace"
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}

            <text
              x="280"
              y="172"
              textAnchor="middle"
              fill="var(--svg-muted)"
              fontSize="10"
              fontFamily="monospace"
            >
              STRICT FIELD-LEVEL PAYLOAD PARITY · NO ASSUMED VENDOR ENUMS
            </text>
          </svg>
        )}
      </div>

      {/* Concise Selected Node Popover Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-xs font-bold text-brand-primary">
            {activeNode.title}
          </span>
          <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-neutral-400">
            {activeNode.tag}
          </span>
        </div>
        <p className="text-xs text-neutral-400">{activeNode.detail}</p>
      </div>
    </div>
  );
}
