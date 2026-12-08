"use client";

import React, { useRef } from "react";

interface HeroSpotlightProps {
  children: React.ReactNode;
}

export default function HeroSpotlight({ children }: HeroSpotlightProps) {
  const containerRef = useRef<HTMLElement>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    containerRef.current.style.setProperty("--spot-x", `${x}px`);
    containerRef.current.style.setProperty("--spot-y", `${y}px`);
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || !containerRef.current) return;
    containerRef.current.style.setProperty("--spot-x", "50%");
    containerRef.current.style.setProperty("--spot-y", "35%");
  };

  return (
    <section
      id="overview"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--spot-x": "50%",
          "--spot-y": "35%",
        } as React.CSSProperties
      }
      className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-white/[0.015] px-6 py-12 sm:px-10 sm:py-16"
    >
      {/* Subtle 1px Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 85% 85% at 50% 45%, #000 55%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 85% at 50% 45%, #000 55%, transparent 100%)",
        }}
      />

      {/* Mouse-Tracking Radial Spotlight (Static Centered Fallback on Touch) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(460px circle at var(--spot-x) var(--spot-y), rgba(107, 235, 255, 0.10), rgba(87, 140, 214, 0.03) 45%, transparent 75%)",
        }}
      />

      <div className="relative z-10">{children}</div>
    </section>
  );
}
