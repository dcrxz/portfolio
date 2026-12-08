"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Flame, Gamepad2, RotateCcw, Snowflake, Waves } from "lucide-react";

type BootMode = "fire" | "water" | "ice";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface Platform {
  x: number;
  y: number;
  w: number;
  h: number;
}

const LOGICAL_W = 560;
const LOGICAL_H = 315;
const FIXED_DT = 1 / 60;

const PLATFORMS: Platform[] = [
  { x: 0, y: 278, w: LOGICAL_W, h: 37 },
  { x: 74, y: 214, w: 120, h: 10 },
  { x: 235, y: 162, w: 132, h: 10 },
  { x: 398, y: 204, w: 112, h: 10 },
];

const BEACON_SPOTS = [
  { x: 300, y: 130 },
  { x: 454, y: 172 },
  { x: 134, y: 182 },
  { x: 486, y: 248 },
];

const BOOT_META: Record<
  BootMode,
  {
    label: string;
    keyHint: string;
    trait: string;
    color: string;
    accentClass: string;
  }
> = {
  fire: {
    label: "Fire",
    keyHint: "1",
    trait: "Dash Boost",
    color: "#fb923c",
    accentClass: "border-orange-400/50 bg-orange-400/15 text-orange-300",
  },
  water: {
    label: "Water",
    keyHint: "2",
    trait: "Float Glide",
    color: "#6bebff",
    accentClass: "border-brand-primary/50 bg-brand-primary/15 text-brand-primary",
  },
  ice: {
    label: "Ice",
    keyHint: "3",
    trait: "Low-Friction Slide",
    color: "#f9cefb",
    accentClass: "border-brand-accent/50 bg-brand-accent/15 text-brand-accent",
  },
};

export default function TraversalMiniCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const bootRef = useRef<BootMode>("fire");
  const focusedRef = useRef(false);
  const resetFlagRef = useRef(false);

  const [boot, setBoot] = useState<BootMode>("fire");
  const [fps, setFps] = useState(60);
  const [beaconsHit, setBeaconsHit] = useState(0);
  const [isFocused, setIsFocused] = useState(false);

  const selectBoot = (mode: BootMode) => {
    bootRef.current = mode;
    setBoot(mode);
  };

  const triggerReset = () => {
    resetFlagRef.current = true;
    setBeaconsHit(0);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const keys = new Set<string>();
    const particles: Particle[] = [];

    const player = {
      x: 68,
      y: 246,
      w: 18,
      h: 24,
      vx: 0,
      vy: 0,
      grounded: false,
      facing: 1,
      dashCooldown: 0,
      dashTimer: 0,
    };

    let beaconIndex = 0;
    let accumulator = 0;
    let lastTime = performance.now();
    let framesInWindow = 0;
    let fpsTimer = lastTime;
    let rafId = 0;

    const syncCanvasResolution = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    };

    syncCanvasResolution();
    const resizeObserver = new ResizeObserver(syncCanvasResolution);
    resizeObserver.observe(canvas);

    const spawnParticle = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      color: string,
      size: number,
      maxLife: number
    ) => {
      if (particles.length > 90) particles.shift();
      particles.push({ x, y, vx, vy, color, size, life: maxLife, maxLife });
    };

    const resetPlayer = () => {
      player.x = 68;
      player.y = 246;
      player.vx = 0;
      player.vy = 0;
      player.grounded = false;
      player.dashCooldown = 0;
      player.dashTimer = 0;
      beaconIndex = 0;
      particles.length = 0;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const code = e.code;
      if (code === "Digit1") {
        bootRef.current = "fire";
        setBoot("fire");
        return;
      }
      if (code === "Digit2") {
        bootRef.current = "water";
        setBoot("water");
        return;
      }
      if (code === "Digit3") {
        bootRef.current = "ice";
        setBoot("ice");
        return;
      }

      if (
        focusedRef.current &&
        (code === "ArrowUp" ||
          code === "ArrowDown" ||
          code === "ArrowLeft" ||
          code === "ArrowRight" ||
          code === "Space")
      ) {
        e.preventDefault();
      }
      keys.add(code);
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.code);
    };

    const handleWindowBlur = () => {
      keys.clear();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleWindowBlur);

    const stepPhysics = (dt: number) => {
      if (resetFlagRef.current) {
        resetPlayer();
        resetFlagRef.current = false;
      }

      const mode = bootRef.current;
      const moveLeft = keys.has("KeyA") || keys.has("ArrowLeft");
      const moveRight = keys.has("KeyD") || keys.has("ArrowRight");
      const jumpHeld = keys.has("KeyW") || keys.has("ArrowUp") || keys.has("Space");
      const dashPressed = keys.has("ShiftLeft") || keys.has("ShiftRight") || keys.has("KeyE");

      const accel = mode === "ice" ? 680 : mode === "fire" ? 1320 : 980;
      const maxSpeed = mode === "ice" ? 310 : mode === "fire" ? 245 : 215;
      const friction = player.grounded
        ? mode === "ice"
          ? 0.985
          : 0.82
        : 0.94;

      if (moveLeft) {
        player.vx -= accel * dt;
        player.facing = -1;
      }
      if (moveRight) {
        player.vx += accel * dt;
        player.facing = 1;
      }
      if (!moveLeft && !moveRight) {
        player.vx *= friction;
        if (Math.abs(player.vx) < 4) player.vx = 0;
      }

      if (player.dashCooldown > 0) player.dashCooldown -= dt;
      if (player.dashTimer > 0) player.dashTimer -= dt;

      // Fire Boot: Horizontal Dash Boost
      if (mode === "fire" && dashPressed && player.dashCooldown <= 0) {
        player.vx = player.facing * 420;
        player.vy = Math.min(player.vy, -30);
        player.dashTimer = 0.14;
        player.dashCooldown = 0.55;
        for (let i = 0; i < 8; i++) {
          spawnParticle(
            player.x + player.w / 2,
            player.y + player.h * 0.7,
            -player.facing * (70 + Math.random() * 110),
            (Math.random() - 0.5) * 70,
            i % 2 === 0 ? "#fb923c" : "#6bebff",
            2.5,
            0.35
          );
        }
      }

      if (player.dashTimer <= 0) {
        player.vx = Math.max(-maxSpeed, Math.min(maxSpeed, player.vx));
      }

      // Jump
      if (jumpHeld && player.grounded) {
        player.vy = mode === "water" ? -340 : -365;
        player.grounded = false;
      }

      // Gravity & Water Glide
      let gravity = 980;
      if (mode === "water" && jumpHeld && player.vy > 0) {
        gravity = 230;
        player.vy = Math.min(player.vy, 72);
        if (Math.random() < 0.45) {
          spawnParticle(
            player.x + Math.random() * player.w,
            player.y + player.h,
            (Math.random() - 0.5) * 35,
            25 + Math.random() * 25,
            "#6bebff",
            2,
            0.4
          );
        }
      }
      player.vy += gravity * dt;
      player.vy = Math.min(player.vy, 540);

      // Trail particles for Fire & Ice
      if (Math.abs(player.vx) > 95 && Math.random() < 0.4) {
        if (mode === "ice" && player.grounded) {
          spawnParticle(
            player.x + player.w / 2,
            player.y + player.h - 2,
            -player.vx * 0.15,
            -12 - Math.random() * 20,
            "#f9cefb",
            2.2,
            0.38
          );
        } else if (mode === "fire") {
          spawnParticle(
            player.x + player.w / 2,
            player.y + player.h - 3,
            -player.vx * 0.18,
            -20 - Math.random() * 35,
            "#fb923c",
            2.2,
            0.28
          );
        }
      }

      // Integrate X
      player.x += player.vx * dt;
      if (player.x < 8) {
        player.x = 8;
        player.vx = 0;
      } else if (player.x + player.w > LOGICAL_W - 8) {
        player.x = LOGICAL_W - 8 - player.w;
        player.vx = 0;
      }

      // Integrate Y & Platform Collisions
      const prevBottom = player.y + player.h;
      player.y += player.vy * dt;
      player.grounded = false;

      for (const plat of PLATFORMS) {
        const overlapX =
          player.x + player.w > plat.x + 2 && player.x < plat.x + plat.w - 2;
        if (
          overlapX &&
          player.vy >= 0 &&
          prevBottom <= plat.y + 6 &&
          player.y + player.h >= plat.y
        ) {
          player.y = plat.y - player.h;
          player.vy = 0;
          player.grounded = true;
        }
      }

      // Beacon Collection
      const spot = BEACON_SPOTS[beaconIndex];
      const dx = player.x + player.w / 2 - spot.x;
      const dy = player.y + player.h / 2 - spot.y;
      if (dx * dx + dy * dy < 20 * 20) {
        for (let i = 0; i < 10; i++) {
          const angle = (Math.PI * 2 * i) / 10;
          spawnParticle(
            spot.x,
            spot.y,
            Math.cos(angle) * 90,
            Math.sin(angle) * 90,
            "#6bebff",
            2.4,
            0.45
          );
        }
        beaconIndex = (beaconIndex + 1) % BEACON_SPOTS.length;
        setBeaconsHit((prev) => prev + 1);
      }

      // Update Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) particles.splice(i, 1);
      }
    };

    const render = (now: number) => {
      const scaleX = canvas.width / LOGICAL_W;
      const scaleY = canvas.height / LOGICAL_H;
      ctx.save();
      ctx.scale(scaleX, scaleY);

      // Background
      ctx.fillStyle = "#08090C";
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      // Subtle Blueprint Grid
      ctx.strokeStyle = "rgba(255,255,255,0.035)";
      ctx.lineWidth = 1;
      for (let gx = 28; gx < LOGICAL_W; gx += 28) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, LOGICAL_H);
        ctx.stroke();
      }
      for (let gy = 28; gy < LOGICAL_H; gy += 28) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(LOGICAL_W, gy);
        ctx.stroke();
      }

      // Platforms
      for (let i = 0; i < PLATFORMS.length; i++) {
        const p = PLATFORMS[i];
        ctx.fillStyle = i === 0 ? "rgba(255,255,255,0.04)" : "rgba(107,235,255,0.08)";
        ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.strokeStyle = i === 0 ? "rgba(255,255,255,0.12)" : "rgba(107,235,255,0.35)";
        ctx.lineWidth = 1;
        ctx.strokeRect(p.x + 0.5, p.y + 0.5, p.w - 1, p.h - 1);
      }

      // Target Beacon
      const spot = BEACON_SPOTS[beaconIndex];
      const pulse = 7 + Math.sin(now * 0.006) * 2;
      ctx.beginPath();
      ctx.arc(spot.x, spot.y, pulse + 4, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(107,235,255,0.28)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(spot.x, spot.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "#6bebff";
      ctx.fill();

      // Particles
      for (const p of particles) {
        const alpha = Math.max(0, p.life / p.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      // Player Character
      const bootColor = BOOT_META[bootRef.current].color;
      ctx.fillStyle = "#F5F5F5";
      ctx.fillRect(player.x, player.y, player.w, player.h - 5);

      // Elemental Boots Strip
      ctx.fillStyle = bootColor;
      ctx.fillRect(player.x - 1, player.y + player.h - 5, player.w + 2, 5);

      // Visor Indicator
      ctx.fillStyle = "#050505";
      const visorX = player.facing > 0 ? player.x + 10 : player.x + 3;
      ctx.fillRect(visorX, player.y + 5, 5, 3);

      // On-canvas HUD Telemetry
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.font = "10px monospace";
      ctx.fillText(
        `BOOT: ${bootRef.current.toUpperCase()}  |  VX:${Math.round(player.vx)}  VY:${Math.round(player.vy)}`,
        12,
        18
      );

      ctx.restore();
    };

    const loop = (now: number) => {
      const frameDelta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      accumulator += frameDelta;

      while (accumulator >= FIXED_DT) {
        stepPhysics(FIXED_DT);
        accumulator -= FIXED_DT;
      }

      render(now);

      framesInWindow += 1;
      if (now - fpsTimer >= 400) {
        const measured = Math.round((framesInWindow * 1000) / (now - fpsTimer));
        setFps(Math.min(60, Math.max(1, measured)));
        framesInWindow = 0;
        fpsTimer = now;
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, []);

  return (
    <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex flex-col justify-between space-y-5">
      {/* Header Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs text-brand-primary">
          <Gamepad2 className="h-4 w-4" />
          <span>play.dcrxz.com // 1/60s SANDBOX</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-neutral-300">
            ORBS: {beaconsHit}
          </span>
          <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
            {fps} FPS · 1/60s
          </span>
        </div>
      </div>

      {/* Interactive HTML5 Canvas */}
      <div
        ref={wrapperRef}
        tabIndex={0}
        onFocus={() => {
          focusedRef.current = true;
          setIsFocused(true);
        }}
        onBlur={() => {
          focusedRef.current = false;
          setIsFocused(false);
        }}
        onClick={() => wrapperRef.current?.focus()}
        aria-label="Interactive 2D traversal sandbox canvas. Click to focus and use WASD or Arrow keys to move, 1 2 3 to switch boots."
        className={`relative aspect-video w-full overflow-hidden rounded-xl border bg-[#08090C] outline-none transition cursor-crosshair ${
          isFocused
            ? "border-brand-primary/60 shadow-[0_0_24px_rgba(107,235,255,0.12)]"
            : "border-white/15 hover:border-white/25"
        }`}
      >
        <canvas ref={canvasRef} className="block h-full w-full" />
        <div className="pointer-events-none absolute bottom-2 right-2.5 rounded bg-black/70 px-2 py-0.5 font-mono text-[10px] text-neutral-400">
          {isFocused
            ? "WASD/Arrows · Shift=Dash · 1/2/3=Boots"
            : "Click canvas to control"}
        </div>
      </div>

      {/* Elemental Boot Switchers + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {(["fire", "water", "ice"] as BootMode[]).map((mode) => {
            const meta = BOOT_META[mode];
            const active = boot === mode;
            const Icon =
              mode === "fire" ? Flame : mode === "water" ? Waves : Snowflake;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => selectBoot(mode)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition ${
                  active
                    ? `${meta.accentClass} font-bold`
                    : "border-white/10 bg-white/[0.02] text-neutral-400 hover:border-white/25 hover:text-neutral-200"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>
                  [{meta.keyHint}] {meta.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={triggerReset}
            title="Reset sandbox position"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.02] px-2.5 py-1.5 font-mono text-[11px] text-neutral-400 hover:border-white/25 hover:text-white transition"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>

          <a
            href="https://play.dcrxz.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] text-brand-primary hover:underline"
          >
            <span>Full Build</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Bottom Metric Strip */}
      <div className="grid grid-cols-3 gap-3 font-mono text-xs">
        <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
          <div className="text-neutral-500 text-[11px]">TIMESTEP</div>
          <div className="text-brand-text font-bold mt-0.5">1/60s Fixed</div>
        </div>
        <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
          <div className="text-neutral-500 text-[11px]">ACTIVE BOOT</div>
          <div className="text-brand-primary font-bold mt-0.5 truncate">
            {BOOT_META[boot].trait}
          </div>
        </div>
        <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
          <div className="text-neutral-500 text-[11px]">RUNTIME</div>
          <div className="text-brand-accent font-bold mt-0.5">Zero-Dep JS</div>
        </div>
      </div>
    </div>
  );
}
