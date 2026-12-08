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
    transport: "Encrypted peer-to-peer WireGuard tunnels",
    boundary: "Zero public port exposure; device-key ACL enforcement",
    summary:
      "Connects local workstations and home-lab services over an isolated private mesh without opening router ports.",
    color: "#6bebff",
  },
  {
    id: "caddy",
    label: "Caddy TLS Proxy",
    sublabel: "Reverse Proxy + SSL",
    layer: "LAYER 01 // ROUTING",
    transport: "Automated HTTPS / TLS termination",
    boundary: "Internal service routing behind private mesh DNS",
    summary:
      "Routes internal subdomains cleanly to containerized services with automatic certificate renewal and header hygiene.",
    color: "#6bebff",
  },
  {
    id: "ollama",
    label: "Ollama + Open WebUI",
    sublabel: "Local LLM Inference",
    layer: "LAYER 02 // INFERENCE",
    transport: "Local OpenAI-compatible HTTP API",
    boundary: "100% on-premise execution; zero external prompt leakage",
    summary:
      "Hosts quantized open-weight models for spec drafting, code review, and privacy-sensitive document experiments.",
    color: "#578cd6",
  },
  {
    id: "langfuse",
    label: "Langfuse Tracing",
    sublabel: "Spans & Evals",
    layer: "LAYER 03 // OBSERVABILITY",
    transport: "Async OpenTelemetry / SDK span ingestion",
    boundary: "Self-hosted Postgres + ClickHouse telemetry store",
    summary:
      "Captures prompt versions, token latency spans, and rubric regression scores across multi-step agent runs.",
    color: "#f9cefb",
  },
  {
    id: "n8n",
    label: "n8n Workflow Engine",
    sublabel: "Event Pipelines",
    layer: "LAYER 04 // AUTOMATION",
    transport: "Internal webhooks & scheduled cron triggers",
    boundary: "Containerized worker with scoped credentials",
    summary:
      "Orchestrates autonomous agent loops, file ingestion, error-handled retries, and structured notifications.",
    color: "#34d399",
  },
];

export default function AiStackTopology() {
  const [selectedId, setSelectedId] = useState<string>("ollama");
  const active =
    STACK_NODES.find((node) => node.id === selectedId) ?? STACK_NODES[2];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#08090C] p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs text-brand-primary">
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>INTERACTIVE CONTAINER TOPOLOGY // DOCKER COMPOSE (LINUX)</span>
        </div>
        <span className="font-mono text-[11px] text-neutral-500">
          Click any node to inspect sanitized runtime specs
        </span>
      </div>

      {/* Animated SVG Topology */}
      <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#050608] p-3">
        <svg
          viewBox="0 0 880 220"
          className="w-full min-w-[640px] h-auto"
          role="img"
          aria-label="Self-hosted AI and observability stack topology diagram"
        >
          {/* Base Connection Lines */}
          <g stroke="rgba(255,255,255,0.12)" strokeWidth="2" fill="none">
            <path d="M 176 110 L 236 110" />
            <path d="M 392 110 L 452 110" />
            <path d="M 616 96 C 655 96, 655 58, 696 58" />
            <path d="M 616 124 C 655 124, 655 162, 696 162" />
            <path d="M 780 90 L 780 130" />
          </g>

          {/* Animated Data Packets */}
          <motion.path
            d="M 176 110 L 236 110"
            fill="none"
            stroke="#6bebff"
            strokeWidth="2"
            strokeDasharray="6 10"
            animate={{ strokeDashoffset: [32, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M 392 110 L 452 110"
            fill="none"
            stroke="#578cd6"
            strokeWidth="2"
            strokeDasharray="6 10"
            animate={{ strokeDashoffset: [32, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M 616 96 C 655 96, 655 58, 696 58"
            fill="none"
            stroke="#f9cefb"
            strokeWidth="2"
            strokeDasharray="5 9"
            animate={{ strokeDashoffset: [28, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M 616 124 C 655 124, 655 162, 696 162"
            fill="none"
            stroke="#34d399"
            strokeWidth="2"
            strokeDasharray="5 9"
            animate={{ strokeDashoffset: [28, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M 780 90 L 780 130"
            fill="none"
            stroke="#6bebff"
            strokeWidth="1.8"
            strokeDasharray="4 6"
            animate={{ strokeDashoffset: [20, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />

          {/* Topology Nodes */}
          {[
            { id: "tailscale", x: 16, y: 74, w: 160, h: 72 },
            { id: "caddy", x: 236, y: 74, w: 156, h: 72 },
            { id: "ollama", x: 452, y: 74, w: 164, h: 72 },
            { id: "langfuse", x: 696, y: 22, w: 168, h: 68 },
            { id: "n8n", x: 696, y: 130, w: 168, h: 68 },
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
                  fill={
                    isSelected
                      ? "rgba(107,235,255,0.10)"
                      : "rgba(255,255,255,0.025)"
                  }
                  stroke={isSelected ? spec.color : "rgba(255,255,255,0.16)"}
                  strokeWidth={isSelected ? "1.8" : "1"}
                />
                <circle cx={box.x + 16} cy={box.y + 18} r="4" fill={spec.color} />
                <text
                  x={box.x + 28}
                  y={box.y + 22}
                  fill="rgba(255,255,255,0.5)"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {spec.layer.split(" // ")[0]}
                </text>
                <text
                  x={box.x + box.w / 2}
                  y={box.y + 42}
                  textAnchor="middle"
                  fill="#F5F5F5"
                  fontSize="12"
                  fontWeight="700"
                >
                  {spec.label}
                </text>
                <text
                  x={box.x + box.w / 2}
                  y={box.y + 58}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.55)"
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

      {/* Selected Node Spec Panel */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-4">
        <div className="md:col-span-5 space-y-1.5">
          <div className="font-mono text-[11px]" style={{ color: active.color }}>
            {active.layer}
          </div>
          <div className="text-base font-bold text-brand-text">
            {active.label}
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">
            {active.summary}
          </p>
        </div>
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
          <div className="rounded-lg border border-white/[0.08] bg-[#050608] p-3">
            <div className="text-[10px] uppercase text-neutral-500">
              TRANSPORT / PROTOCOL
            </div>
            <div className="mt-1 text-neutral-200">{active.transport}</div>
          </div>
          <div className="rounded-lg border border-white/[0.08] bg-[#050608] p-3">
            <div className="text-[10px] uppercase text-neutral-500">
              ISOLATION BOUNDARY
            </div>
            <div className="mt-1 text-neutral-200">{active.boundary}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
