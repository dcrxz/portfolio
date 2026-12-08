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
      className="relative overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#FFFFFF] px-6 py-12 sm:px-12 sm:py-16 shadow-mobbin"
    >
      {/* Subtle 1px Editorial Gallery Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--hero-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--hero-grid) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 85% 85% at 50% 45%, #000 55%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 85% at 50% 45%, #000 55%, transparent 100%)",
        }}
      />

      {/* Soft Cobalt Radial Spotlight on Light Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(520px circle at var(--spot-x) var(--spot-y), var(--hero-spot), var(--hero-spot-mid) 45%, transparent 75%)",
        }}
      />

      <div className="relative z-10">{children}</div>
    </section>
  );
}
