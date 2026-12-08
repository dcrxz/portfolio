"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface StackNodeSpec {
  id: string;
  label: string;
  sublabel: string;
  layer: string;
  transport: string;
  boundary: string;
  summary: string;
  color: string;
}

const STACK_NODES: StackNodeSpec[] = [
  {
    id: "tailscale",
    label: "Tailscale Mesh",
    sublabel: "WireGuard Zero-Trust",
    layer: "LAYER 01 // INGRESS",
    transport: "Encrypted peer-to-peer WireGuard",
    boundary: "Zero public ports; device-key ACLs",
    summary: "Isolated private mesh connecting local workstations and home-lab nodes.",
    color: "var(--svg-primary)",
  },
  {
    id: "caddy",
    label: "Caddy TLS Proxy",
    sublabel: "Reverse Proxy + SSL",
    layer: "LAYER 01 // ROUTING",
    transport: "Automated HTTPS / TLS termination",
    boundary: "Internal mesh DNS routing",
    summary: "Clean subdomain routing with automatic certificate renewal and header hygiene.",
    color: "var(--svg-primary)",
  },
  {
    id: "ollama",
    label: "Ollama + Open WebUI",
    sublabel: "Local LLM Inference",
    layer: "LAYER 02 // INFERENCE",
    transport: "Local OpenAI-compatible HTTP API",
    boundary: "100% on-premise; zero prompt leakage",
    summary: "Quantized open-weight models for spec drafting, code review, and local evals.",
    color: "var(--svg-secondary)",
  },
  {
    id: "langfuse",
    label: "Langfuse Tracing",
    sublabel: "Spans & Evals",
    layer: "LAYER 03 // OBSERVABILITY",
    transport: "Async OpenTelemetry span ingestion",
    boundary: "Self-hosted telemetry database",
    summary: "Tracks prompt versions, token latency spans, and rubric regression scores.",
    color: "var(--svg-accent)",
  },
  {
    id: "n8n",
    label: "n8n Workflow Engine",
    sublabel: "Event Pipelines",
    layer: "LAYER 04 // AUTOMATION",
    transport: "Internal webhooks & cron triggers",
    boundary: "Containerized worker; scoped secrets",
    summary: "Orchestrates agent pipelines, file ingestion, retries, and structured alerts.",
    color: "var(--svg-emerald)",
  },
];

export default function AiStackTopology() {
  const [selectedId, setSelectedId] = useState<string>("ollama");
  const active =
    STACK_NODES.find((node) => node.id === selectedId) ?? STACK_NODES[2];

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 space-y-5">
      {/* Compact Header + Quick Layer Pills */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-xs text-brand-primary">
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>CONTAINER TOPOLOGY // DOCKER COMPOSE (LINUX)</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {STACK_NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                active.id === node.id
                  ? "border-brand-primary/60 bg-brand-primary/15 text-brand-primary font-bold"
                  : "border-white/10 bg-[#08090C] text-neutral-400 hover:text-brand-text"
              }`}
            >
              {node.label}
            </button>
          ))}
        </div>
      </div>

      {/* Wide Animated SVG Topology (Primary Focal Point) */}
      <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#050608] p-3 sm:p-5">
        <svg
          viewBox="0 0 880 230"
          className="w-full min-w-[640px] h-auto"
          role="img"
          aria-label="Self-hosted AI and observability stack topology diagram"
        >
          <g stroke="var(--svg-line)" strokeWidth="2" fill="none">
            <path d="M 176 115 L 236 115" />
            <path d="M 392 115 L 452 115" />
            <path d="M 616 100 C 655 100, 655 60, 696 60" />
            <path d="M 616 130 C 655 130, 655 170, 696 170" />
            <path d="M 780 94 L 780 136" />
          </g>

          <motion.path
            d="M 176 115 L 236 115"
            fill="none"
            stroke="var(--svg-primary)"
            strokeWidth="2.2"
            strokeDasharray="6 10"
            animate={{ strokeDashoffset: [32, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M 392 115 L 452 115"
            fill="none"
            stroke="var(--svg-secondary)"
            strokeWidth="2.2"
            strokeDasharray="6 10"
            animate={{ strokeDashoffset: [32, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M 616 100 C 655 100, 655 60, 696 60"
            fill="none"
            stroke="var(--svg-accent)"
            strokeWidth="2.2"
            strokeDasharray="5 9"
            animate={{ strokeDashoffset: [28, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M 616 130 C 655 130, 655 170, 696 170"
            fill="none"
            stroke="var(--svg-emerald)"
            strokeWidth="2.2"
            strokeDasharray="5 9"
            animate={{ strokeDashoffset: [28, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M 780 94 L 780 136"
            fill="none"
            stroke="var(--svg-primary)"
            strokeWidth="1.8"
            strokeDasharray="4 6"
            animate={{ strokeDashoffset: [20, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />

          {[
            { id: "tailscale", x: 16, y: 78, w: 160, h: 74 },
            { id: "caddy", x: 236, y: 78, w: 156, h: 74 },
            { id: "ollama", x: 452, y: 78, w: 164, h: 74 },
            { id: "langfuse", x: 696, y: 24, w: 168, h: 70 },
            { id: "n8n", x: 696, y: 136, w: 168, h: 70 },
          ].map((box) => {
            const spec = STACK_NODES.find((n) => n.id === box.id)!;
            const isSelected = active.id === box.id;
            return (
              <g
                key={box.id}
                onClick={() => setSelectedId(box.id)}
                className="cursor-pointer"
              >
                <rect
                  x={box.x}
                  y={box.y}
                  width={box.w}
                  height={box.h}
                  rx="12"
                  fill={isSelected ? "var(--svg-node-active-bg)" : "var(--svg-node-bg)"}
                  stroke={isSelected ? spec.color : "var(--svg-node-border)"}
                  strokeWidth={isSelected ? "1.8" : "1"}
                />
                <circle cx={box.x + 16} cy={box.y + 18} r="4" fill={spec.color} />
                <text
                  x={box.x + 28}
                  y={box.y + 22}
                  fill="var(--svg-muted)"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {spec.layer.split(" // ")[0]}
                </text>
                <text
                  x={box.x + box.w / 2}
                  y={box.y + 43}
                  textAnchor="middle"
                  fill="var(--svg-text)"
                  fontSize="12.5"
                  fontWeight="700"
                >
                  {spec.label}
                </text>
                <text
                  x={box.x + box.w / 2}
                  y={box.y + 60}
                  textAnchor="middle"
                  fill="var(--svg-subtext)"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {spec.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Compact Selected Node Telemetry Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 rounded-xl border border-white/10 bg-[#08090C] p-4 font-mono text-xs">
        <div>
          <div className="text-[10px] uppercase text-neutral-500">{active.layer}</div>
          <div className="mt-1 font-sans text-sm font-bold text-brand-text">
            {active.label}
          </div>
          <div className="mt-0.5 font-sans text-xs text-neutral-400">
            {active.summary}
          </div>
        </div>
        <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-3">
          <div className="text-[10px] uppercase text-neutral-500">TRANSPORT</div>
          <div className="mt-1 text-neutral-200">{active.transport}</div>
        </div>
        <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-3">
          <div className="text-[10px] uppercase text-neutral-500">BOUNDARY</div>
          <div className="mt-1 text-neutral-200">{active.boundary}</div>
        </div>
      </div>
    </div>
  );
}
