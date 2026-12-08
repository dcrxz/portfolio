"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, Gamepad2 } from "lucide-react";

export default function TraversalMiniCanvas() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  return (
    <div className="w-full rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-4 sm:p-6 shadow-mobbin flex flex-col space-y-4">
      {/* Header Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#111111]">
          <Gamepad2 className="h-4 w-4 text-[#2563EB]" />
          <span>play.dcrxz.com // 30S GAMEPLAY DEMO</span>
        </div>

        <span className="rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#2563EB]">
          1080p · 60 FPS
        </span>
      </div>

      {/* Full-Width 16:9 Muted Looped Demo Viewport */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#111111]">
        <video
          ref={videoRef}
          src="/parallax-30s-demo.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="block h-full w-full object-cover"
        />
      </div>

      {/* Concise Metadata Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#52525B]">
        <span>1/60s Fixed Timestep · 3 Elemental Boots · Zero-Dep JS</span>
        <a
          href="https://play.dcrxz.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-bold text-[#2563EB] hover:underline"
        >
          <span>Open Full Build</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
