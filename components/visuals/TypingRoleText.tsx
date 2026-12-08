"use client";

import React, { useEffect, useState } from "react";

const ROLES = [
  "AI Product Orchestrator",
  "Enterprise Learning Tech Consultant",
  "Spec-Driven Systems Builder",
];

const TYPE_SPEED_MS = 52;
const DELETE_SPEED_MS = 28;
const HOLD_DELAY_MS = 2000;
const NEXT_ROLE_DELAY_MS = 320;

export default function TypingRoleText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(ROLES[0]);
  const [phase, setPhase] = useState<"holding" | "deleting" | "typing">("holding");

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const currentRole = ROLES[roleIndex];
    let timerId: number;

    if (phase === "holding") {
      timerId = window.setTimeout(() => {
        setPhase("deleting");
      }, HOLD_DELAY_MS);
    } else if (phase === "deleting") {
      if (displayed.length > 0) {
        timerId = window.setTimeout(() => {
          setDisplayed(currentRole.slice(0, displayed.length - 1));
        }, DELETE_SPEED_MS);
      } else {
        timerId = window.setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
          setPhase("typing");
        }, NEXT_ROLE_DELAY_MS);
      }
    } else {
      if (displayed.length < currentRole.length) {
        timerId = window.setTimeout(() => {
          setDisplayed(currentRole.slice(0, displayed.length + 1));
        }, TYPE_SPEED_MS);
      } else {
        timerId = window.setTimeout(() => {
          setPhase("holding");
        }, TYPE_SPEED_MS);
      }
    }

    return () => window.clearTimeout(timerId);
  }, [displayed, phase, roleIndex]);

  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E5E7EB] bg-[#FFFFFF] px-4 py-2 shadow-mobbin">
      <span
        aria-hidden="true"
        className="h-2 w-2 shrink-0 rounded-full bg-[#2563EB]"
      />
      <span className="font-mono text-[11px] uppercase tracking-wider text-[#52525B]">
        ROLE
      </span>
      <span
        aria-hidden="true"
        className="h-3.5 w-px bg-[#E5E7EB]"
      />
      <span
        className="inline-flex min-h-[1.25rem] items-center font-mono text-xs sm:text-sm font-bold text-[#111111]"
        aria-live="polite"
      >
        <span>{displayed}</span>
        <span
          aria-hidden="true"
          className="typing-cursor ml-0.5 inline-block h-4 w-[2px] rounded-full bg-[#2563EB]"
        />
      </span>
    </div>
  );
}
