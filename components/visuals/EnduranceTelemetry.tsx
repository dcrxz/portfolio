"use client";

import React from "react";
import { Trophy } from "lucide-react";

const TRI_WEEKS = [
  { swim: 1.5, bike: 3.0, run: 2.2 },
  { swim: 1.6, bike: 3.4, run: 2.5 },
  { swim: 1.8, bike: 3.8, run: 2.8 },
  { swim: 1.2, bike: 2.6, run: 2.0 },
  { swim: 1.9, bike: 4.2, run: 3.0 },
  { swim: 2.0, bike: 4.6, run: 3.2 },
  { swim: 2.1, bike: 5.0, run: 3.5 },
  { swim: 1.4, bike: 3.2, run: 2.3 },
  { swim: 2.1, bike: 5.4, run: 3.6 },
  { swim: 2.2, bike: 5.8, run: 3.8 },
  { swim: 2.3, bike: 6.2, run: 4.0 },
  { swim: 1.5, bike: 3.6, run: 2.5 },
  { swim: 2.2, bike: 5.6, run: 3.8 },
  { swim: 2.0, bike: 4.8, run: 3.4 },
  { swim: 1.4, bike: 3.0, run: 2.2 },
  { swim: 0.9, bike: 1.8, run: 1.5 },
];

export default function EnduranceTelemetry() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 01: Standard Chartered Hanoi Marathon */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 flex flex-col justify-between space-y-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono text-xs text-brand-primary">
            <span>MARATHON</span>
            <Trophy className="h-3.5 w-3.5" />
          </div>
          <div className="text-xl font-bold text-brand-text">42.2 km</div>
          <div className="text-xs font-medium text-neutral-300">
            Standard Chartered Hanoi Marathon
          </div>
        </div>

        {/* Closed-Loop Hanoi Route Silhouette SVG */}
        <div className="rounded-xl border border-white/[0.07] bg-[#08090C] p-2.5">
          <svg
            viewBox="0 0 200 76"
            className="w-full h-auto"
            role="img"
            aria-label="Hanoi Marathon closed-loop route silhouette"
          >
            {/* Subtle West Lake / River Grid Reference */}
            <line
              x1="8"
              y1="64"
              x2="192"
              y2="64"
              stroke="var(--svg-line)"
              strokeWidth="1"
            />
            {/* Closed-loop course inspired by West Lake -> Long Bien -> Hoan Kiem */}
            <path
              d="M 46 54 C 24 48, 22 22, 48 16 C 70 10, 92 22, 108 18 C 134 12, 168 18, 174 36 C 178 50, 152 60, 124 56 C 98 52, 74 62, 46 54 Z"
              fill="var(--svg-node-active-bg)"
              stroke="var(--svg-primary)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Start / Finish Hoan Kiem Marker */}
            <circle cx="96" cy="55" r="4" fill="var(--color-brand-background)" stroke="var(--svg-primary)" strokeWidth="2" />
            <circle cx="96" cy="55" r="1.8" fill="var(--svg-accent)" />
            <rect
              x="128"
              y="6"
              width="62"
              height="16"
              rx="4"
              fill="var(--svg-node-active-bg)"
              stroke="var(--svg-primary)"
              strokeWidth="0.8"
            />
            <text
              x="159"
              y="17"
              textAnchor="middle"
              fill="var(--svg-primary)"
              fontSize="8.5"
              fontFamily="monospace"
              fontWeight="700"
            >
              42.2 KM
            </text>
          </svg>
        </div>

        <p className="text-xs text-neutral-500">
          18-week polarized 80/20 block periodization and aerobic threshold pacing.
        </p>
      </div>

      {/* 02: National MILO Marathon Qualifier */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 flex flex-col justify-between space-y-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono text-xs text-brand-secondary">
            <span>HALF MARATHON PR</span>
            <Trophy className="h-3.5 w-3.5" />
          </div>
          <div className="text-xl font-bold text-brand-text">1:44:30</div>
          <div className="text-xs font-medium text-neutral-300">
            National MILO Marathon Qualifier
          </div>
        </div>

        {/* Pacing Split Bars + Negative Split Sparkline SVG */}
        <div className="rounded-xl border border-white/[0.07] bg-[#08090C] p-2.5">
          <svg
            viewBox="0 0 200 76"
            className="w-full h-auto"
            role="img"
            aria-label="Half marathon negative split pacing chart against qualifying threshold"
          >
            {/* Qualifying Threshold Line */}
            <line
              x1="10"
              y1="26"
              x2="190"
              y2="26"
              stroke="var(--svg-accent)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text
              x="188"
              y="21"
              textAnchor="end"
              fill="var(--svg-accent)"
              fontSize="7.5"
              fontFamily="monospace"
            >
              QUALIFY THRESHOLD
            </text>

            {/* 5km Split Bars (progressive negative split speed) */}
            {[
              { x: 18, h: 28, label: "5K" },
              { x: 60, h: 32, label: "10K" },
              { x: 102, h: 38, label: "15K" },
              { x: 144, h: 46, label: "21K" },
            ].map((bar) => (
              <g key={bar.label}>
                <rect
                  x={bar.x}
                  y={64 - bar.h}
                  width="24"
                  height={bar.h}
                  rx="3"
                  fill="var(--svg-node-active-bg)"
                  stroke="var(--svg-secondary)"
                  strokeWidth="0.9"
                />
                <text
                  x={bar.x + 12}
                  y="73"
                  textAnchor="middle"
                  fill="var(--svg-subtext)"
                  fontSize="7.5"
                  fontFamily="monospace"
                >
                  {bar.label}
                </text>
              </g>
            ))}

            {/* Negative Split Sparkline */}
            <polyline
              points="30,36 72,32 114,26 156,18"
              fill="none"
              stroke="var(--svg-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[
              [30, 36],
              [72, 32],
              [114, 26],
              [156, 18],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="2.5" fill="var(--svg-primary)" />
            ))}
          </svg>
        </div>

        <p className="text-xs text-neutral-500">
          Hit regional championship qualifying standard through lactate threshold splits.
        </p>
      </div>

      {/* 03: Backyard Ultra Trail Race */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 flex flex-col justify-between space-y-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono text-xs text-brand-accent">
            <span>TRAIL ULTRA</span>
            <Trophy className="h-3.5 w-3.5" />
          </div>
          <div className="text-xl font-bold text-brand-text">34 km (5 Loops)</div>
          <div className="text-xs font-medium text-neutral-300">
            Backyard Ultra Trail Race
          </div>
        </div>

        {/* 5-Loop Cumulative Elevation Sparkline SVG */}
        <div className="rounded-xl border border-white/[0.07] bg-[#08090C] p-2.5">
          <svg
            viewBox="0 0 200 76"
            className="w-full h-auto"
            role="img"
            aria-label="5-loop backyard ultra elevation profile sparkline"
          >
            {/* Hourly Loop Dividers */}
            {[42, 78, 114, 150].map((gx) => (
              <line
                key={gx}
                x1={gx}
                y1="10"
                x2={gx}
                y2="62"
                stroke="var(--svg-line)"
                strokeWidth="1"
                strokeDasharray="2 3"
              />
            ))}

            {/* 5-Loop Elevation Fill & Line */}
            <path
              d="M 8 60 L 18 40 L 28 24 L 38 44 L 44 58 L 54 38 L 64 22 L 74 42 L 80 58 L 90 36 L 100 20 L 110 42 L 116 58 L 126 35 L 136 18 L 146 40 L 152 58 L 162 34 L 174 16 L 188 54 L 188 62 L 8 62 Z"
              fill="var(--svg-node-active-bg)"
            />
            <polyline
              points="8,60 18,40 28,24 38,44 44,58 54,38 64,22 74,42 80,58 90,36 100,20 110,42 116,58 126,35 136,18 146,40 152,58 162,34 174,16 188,54"
              fill="none"
              stroke="var(--svg-accent)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {["L1", "L2", "L3", "L4", "L5"].map((label, idx) => (
              <text
                key={label}
                x={24 + idx * 36}
                y="73"
                textAnchor="middle"
                fill="var(--svg-subtext)"
                fontSize="7.5"
                fontFamily="monospace"
              >
                {label}
              </text>
            ))}
          </svg>
        </div>

        <p className="text-xs text-neutral-500">
          Hourly loop elimination format testing systematic glycogen fueling and grit.
        </p>
      </div>

      {/* 04: Tabuelan Triathlon */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 flex flex-col justify-between space-y-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono text-xs text-emerald-400">
            <span>MULTI-SPORT</span>
            <Trophy className="h-3.5 w-3.5" />
          </div>
          <div className="text-xl font-bold text-brand-text">117-Hr Build</div>
          <div className="text-xs font-medium text-neutral-300">
            Tabuelan Triathlon Finisher
          </div>
        </div>

        {/* 16-Week Swim/Bike/Run Volume Chart SVG */}
        <div className="rounded-xl border border-white/[0.07] bg-[#08090C] p-2.5">
          <svg
            viewBox="0 0 200 76"
            className="w-full h-auto"
            role="img"
            aria-label="16-week triathlon swim bike run training volume bar chart"
          >
            {/* Legend */}
            <g fontSize="7" fontFamily="monospace">
              <circle cx="14" cy="9" r="2.5" fill="var(--svg-primary)" />
              <text x="20" y="11.5" fill="var(--svg-subtext)">
                SWIM
              </text>
              <circle cx="56" cy="9" r="2.5" fill="var(--svg-secondary)" />
              <text x="62" y="11.5" fill="var(--svg-subtext)">
                BIKE
              </text>
              <circle cx="96" cy="9" r="2.5" fill="var(--svg-accent)" />
              <text x="102" y="11.5" fill="var(--svg-subtext)">
                RUN
              </text>
              <text x="190" y="11.5" textAnchor="end" fill="var(--svg-emerald)">
                16 WKS
              </text>
            </g>

            {/* Stacked Bars */}
            {TRI_WEEKS.map((wk, idx) => {
              const x = 10 + idx * 11.4;
              const scale = 3.8;
              const runH = wk.run * scale;
              const bikeH = wk.bike * scale;
              const swimH = wk.swim * scale;
              const base = 66;
              return (
                <g key={idx}>
                  <rect
                    x={x}
                    y={base - runH}
                    width="7.5"
                    height={runH}
                    rx="1"
                    fill="var(--svg-accent)"
                    opacity="0.85"
                  />
                  <rect
                    x={x}
                    y={base - runH - bikeH}
                    width="7.5"
                    height={bikeH}
                    rx="1"
                    fill="var(--svg-secondary)"
                    opacity="0.9"
                  />
                  <rect
                    x={x}
                    y={base - runH - bikeH - swimH}
                    width="7.5"
                    height={swimH}
                    rx="1"
                    fill="var(--svg-primary)"
                    opacity="0.95"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <p className="text-xs text-neutral-500">
          16-week swim-bike-run conditioning protocol balanced alongside full-time product work.
        </p>
      </div>
    </div>
  );
}
