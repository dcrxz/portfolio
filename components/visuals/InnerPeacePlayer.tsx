"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, Square } from "lucide-react";

const VIDEO_ID = "QuXDJRdygAc";

const EQ_BARS = [
  { idle: 6, peak: 22, duration: 0.55, delay: 0 },
  { idle: 11, peak: 28, duration: 0.48, delay: 0.1 },
  { idle: 8, peak: 20, duration: 0.62, delay: 0.18 },
  { idle: 14, peak: 30, duration: 0.52, delay: 0.06 },
  { idle: 9, peak: 24, duration: 0.58, delay: 0.14 },
  { idle: 7, peak: 18, duration: 0.5, delay: 0.22 },
];

export default function InnerPeacePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative flex flex-col sm:flex-row sm:h-20 items-start sm:items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#08090C] px-5 py-4 sm:py-0">
      {/* Hidden/Clipped 1px x 1px Sound-Only YouTube nocookie Iframe */}
      {isPlaying && (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
          title="Inner Peace Station — Audio Stream"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          className="pointer-events-none absolute h-px w-px overflow-hidden border-0 opacity-0"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}

      {/* Left: Play/Stop Control + Track Metadata */}
      <div className="flex items-center gap-4 min-w-0">
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? "Stop Track" : "Play Track"}
          className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs font-bold transition ${
            isPlaying
              ? "border-brand-primary/60 bg-brand-primary/15 text-brand-primary"
              : "border-brand-accent/40 bg-brand-accent/10 text-brand-accent hover:border-brand-accent/70 hover:bg-brand-accent/20"
          }`}
        >
          {isPlaying ? (
            <>
              <Square className="h-3.5 w-3.5 fill-current" />
              <span>Stop Track</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Play Track</span>
            </>
          )}
        </button>

        <div className="min-w-0">
          <div className="truncate font-sans text-sm font-medium text-brand-text">
            Inner Peace Station // Reggae-Dubstep Affirmation Mix
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-neutral-400">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isPlaying ? "bg-brand-primary animate-pulse" : "bg-neutral-600"
              }`}
            />
            <span>
              {isPlaying
                ? "STREAMING AUDIO · YOUTUBE-NOCOOKIE"
                : "SOUND-ONLY STREAM · -14 LUFS MASTERED"}
            </span>
          </div>
        </div>
      </div>

      {/* Right: Animated Equalizer Bars + External YouTube Link */}
      <div className="flex items-center gap-4 shrink-0 self-end sm:self-center">
        <div
          aria-hidden="true"
          className="flex h-8 items-end gap-1 rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-1"
        >
          {EQ_BARS.map((bar, idx) => (
            <motion.span
              key={idx}
              className={`w-1 rounded-full ${
                isPlaying
                  ? idx % 2 === 0
                    ? "bg-brand-primary"
                    : "bg-brand-accent"
                  : "bg-white/20"
              }`}
              animate={
                isPlaying
                  ? { height: [bar.idle, bar.peak, bar.idle * 1.2, bar.idle] }
                  : { height: bar.idle }
              }
              transition={
                isPlaying
                  ? {
                      duration: bar.duration,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: bar.delay,
                    }
                  : { duration: 0.25 }
              }
            />
          ))}
        </div>

        <a
          href="https://www.youtube.com/@dcrxz001"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-xs text-neutral-300 hover:text-brand-primary transition-colors"
        >
          <span>YouTube</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
