"use client";

import React, { useEffect, useRef } from "react";

interface MarqueeItem {
  emoji: string;
  label: string;
}

interface DualMarqueeProps {
  row1: MarqueeItem[];
  row2: MarqueeItem[];
}

const PILL_THEMES = [
  "bg-brand-accent text-brand-ink",
  "bg-brand-primary text-white",
  "bg-white text-brand-ink",
];

export function DualMarquee({ row1, row2 }: DualMarqueeProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const t1 = track1Ref.current;
    const t2 = track2Ref.current;
    if (!wrap || !t1 || !t2) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let visible = true;
    let rafId = 0;
    const start = performance.now();

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(wrap);

    const tick = (now: number) => {
      if (visible) {
        const elapsed = now - start;
        const scrollShift = window.scrollY * 0.25;
        const half1 = t1.scrollWidth / 2 || 1;
        const half2 = t2.scrollWidth / 2 || 1;
        const x1 = -((elapsed * 0.032 + scrollShift) % half1);
        const x2 = -half2 + ((elapsed * 0.028 + scrollShift * 0.85) % half2);
        t1.style.transform = `translate3d(${x1}px, 0, 0)`;
        t2.style.transform = `translate3d(${x2}px, 0, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const repeated1 = [...row1, ...row1, ...row1, ...row1];
  const repeated2 = [...row2, ...row2, ...row2, ...row2];

  return (
    <div ref={wrapRef} className="gz-chips" aria-label="Sorotan gerakan pelajar PW IPM Jawa Tengah">
      {/* Row 1 */}
      <div className="mb-3.5 overflow-hidden py-1.5">
        <div ref={track1Ref} className="flex w-max items-center gap-3.5 will-change-transform">
          {repeated1.map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className={`gz-chip-pill ${PILL_THEMES[idx % 3]}`}
              style={{ transform: idx % 2 === 0 ? "rotate(-2deg)" : "rotate(1.5deg)" }}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-ink/20 bg-brand-highlight text-[18px]">
                {item.emoji}
              </span>
              <span>{item.label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Row 2 (Opposite direction) */}
      <div className="overflow-hidden py-1.5">
        <div ref={track2Ref} className="flex w-max items-center gap-3.5 will-change-transform">
          {repeated2.map((item, idx) => (
            <span
              key={`r2-${idx}`}
              className={`gz-chip-pill ${PILL_THEMES[(idx + 1) % 3]}`}
              style={{ transform: idx % 2 === 0 ? "rotate(1.5deg)" : "rotate(-2deg)" }}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-ink/20 bg-brand-tint text-[18px]">
                {item.emoji}
              </span>
              <span>{item.label}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
