"use client";

import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * PopIt — a small break-time section above the footer.
 * Matte monochrome bubbles in the site's editorial language; color lives
 * only in the center dot, using the dock palette. Sound is synthesized
 * (no assets), pitch climbs as the board empties.
 * Layout audited with better-ui / better-layout / better-typography:
 * concentric radii (28 card > 20 tray), tabular HUD numbers, one
 * centered column aligned with the page grid.
 */

const ROW_COLORS = ["#0284c7", "#7c3aed", "#059669", "#d97706", "#0284c7", "#7c3aed"];
const CONFETTI_COLORS = ["#0284c7", "#7c3aed", "#059669", "#d97706"];
const TOTAL = 36;
const BEST_KEY = "popit-best-seconds";

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function PopIt() {
  const [popped, setPopped] = useState<boolean[]>(() => Array(TOTAL).fill(false));
  const [seconds, setSeconds] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const [muted, setMuted] = useState(false);
  const [message, setMessage] = useState("Start anywhere.");
  const startRef = useRef<number | null>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const poppedCount = popped.filter(Boolean).length;
  const cleared = poppedCount === TOTAL;

  useEffect(() => {
    const stored = window.localStorage.getItem(BEST_KEY);
    if (stored) setBest(Number(stored));
  }, []);

  useEffect(() => {
    if (startRef.current === null || cleared) return;
    const id = window.setInterval(() => {
      if (startRef.current !== null) {
        setSeconds(Math.floor((Date.now() - startRef.current) / 1000));
      }
    }, 400);
    return () => window.clearInterval(id);
  }, [cleared, poppedCount]);

  const tone = useCallback(
    (freq: number, duration = 0.1, volume = 0.18) => {
      if (muted) return;
      try {
        audioRef.current ??= new AudioContext();
        const ctx = audioRef.current;
        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq * 1.7, t);
        osc.frequency.exponentialRampToValueAtTime(freq, t + 0.06);
        gain.gain.setValueAtTime(volume, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + duration);
      } catch {
        // Audio is decoration; never break the game for it.
      }
    },
    [muted]
  );

  const confetti = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const particles = Array.from({ length: 120 }, () => ({
      x: window.innerWidth / 2,
      y: window.innerHeight * 0.8,
      vx: (Math.random() - 0.5) * 13,
      vy: -Math.random() * 12 - 5,
      size: Math.random() * 6 + 3,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rotation: Math.random() * Math.PI * 2,
    }));
    let frame = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.rotation += 0.1;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
      if (++frame < 110) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    requestAnimationFrame(tick);
  }, []);

  const pop = (index: number) => {
    if (popped[index]) return;
    if (startRef.current === null) startRef.current = Date.now();
    const next = [...popped];
    next[index] = true;
    const count = poppedCount + 1;
    setPopped(next);
    tone(360 + (count / TOTAL) * 640 + Math.floor(index / 6) * 22);
    if (navigator.vibrate) navigator.vibrate(8);
    if (count === TOTAL) {
      const elapsed = Math.max(
        1,
        Math.floor((Date.now() - (startRef.current ?? Date.now())) / 1000)
      );
      setSeconds(elapsed);
      setMessage(`Cleared in ${formatTime(elapsed)}. Flip it.`);
      setBest((prev) => {
        const value = prev === null ? elapsed : Math.min(prev, elapsed);
        window.localStorage.setItem(BEST_KEY, String(value));
        return value;
      });
      [523, 659, 784, 1046].forEach((f, i) =>
        window.setTimeout(() => tone(f, 0.18), i * 100)
      );
      confetti();
    }
  };

  const reset = () => {
    setPopped(Array(TOTAL).fill(false));
    setSeconds(0);
    startRef.current = null;
    setMessage("Start anywhere.");
  };

  const stats = [
    { label: "Popped", value: `${poppedCount}/${TOTAL}` },
    { label: "Time", value: formatTime(seconds) },
    { label: "Best", value: best === null ? "—" : formatTime(best) },
  ];

  return (
    <section aria-label="Pop it, a small interactive break" className="py-10">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60]"
      />
      <div className="mx-auto max-w-[440px] rounded-[28px] border border-[var(--color-border)] bg-[var(--color-bg-subtle)] p-5 shadow-[var(--shadow-float)] sm:p-6">
        {/* HUD: three stats, tabular so digits never jitter */}
        <div className="grid grid-cols-3 gap-3 pb-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--color-fg-secondary)]">
                {stat.label}
              </div>
              <div className="mt-0.5 text-[17px] font-semibold tabular-nums text-[var(--color-fg)]">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Board tray */}
        <div className="rounded-[20px] border border-[var(--color-border)] bg-[var(--color-bg-muted)] p-4 sm:p-5">
          <div
            className="grid grid-cols-6 gap-2.5 sm:gap-3"
            role="group"
            aria-label="Pop-it board"
          >
            {popped.map((isPopped, index) => (
              <button
                key={index}
                type="button"
                onClick={() => pop(index)}
                aria-label={
                  isPopped
                    ? `Bubble ${index + 1}, popped`
                    : `Pop bubble ${index + 1}`
                }
                aria-pressed={isPopped}
                className={cn(
                  "group relative aspect-square rounded-full border border-transparent",
                  "transition-[transform,box-shadow] duration-150 ease-out",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]",
                  isPopped
                    ? "scale-[0.94] cursor-default shadow-[inset_0_8px_16px_rgba(0,0,0,0.16),inset_0_-2px_4px_rgba(255,255,255,0.35)]"
                    : "cursor-pointer shadow-[inset_0_-8px_14px_rgba(0,0,0,0.08),inset_0_4px_6px_rgba(255,255,255,0.55),0_6px_14px_rgba(0,0,0,0.07)] hover:-translate-y-0.5 active:scale-90 motion-safe:active:duration-75"
                )}
                style={{
                  background: isPopped
                    ? "radial-gradient(circle at 50% 60%, rgba(0,0,0,0.20), transparent 62%), var(--color-bg-subtle)"
                    : "radial-gradient(circle at 34% 26%, rgba(255,255,255,0.8), transparent 42%), linear-gradient(160deg, var(--color-bg), var(--color-bg-muted))",
                }}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute rounded-full transition-all duration-150",
                    isPopped ? "inset-[44%] opacity-35" : "inset-[38%] opacity-90"
                  )}
                  style={{ background: ROW_COLORS[Math.floor(index / 6)] }}
                />
              </button>
            ))}
          </div>
          <div
            className="mt-4 h-[2px] overflow-hidden rounded-full bg-[var(--color-border)]"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={TOTAL}
            aria-valuenow={poppedCount}
            aria-label="Bubbles popped"
          >
            <div
              className="h-full rounded-full bg-[var(--color-fg)] transition-[width] duration-300"
              style={{ width: `${(poppedCount / TOTAL) * 100}%` }}
            />
          </div>
        </div>

        {/* Status + controls */}
        <div className="flex items-center justify-between gap-3 pt-4">
          <span
            aria-live="polite"
            className="text-[12px] text-[var(--color-fg-secondary)]"
          >
            {message}
          </span>
          <span className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-pressed={muted}
              className="min-h-[36px] cursor-pointer rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-4 text-[12px] font-semibold text-[var(--color-fg)] transition-colors hover:bg-[var(--color-bg-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
            >
              {muted ? "Sound off" : "Sound on"}
            </button>
            <button
              type="button"
              onClick={reset}
              className="min-h-[36px] cursor-pointer rounded-full bg-[var(--color-fg)] px-4 text-[12px] font-semibold text-[var(--color-fg-inverse)] transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
            >
              Flip board
            </button>
          </span>
        </div>
      </div>
    </section>
  );
}
