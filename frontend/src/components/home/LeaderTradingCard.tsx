"use client";

import React, { useState } from "react";
import { AsteriskBurst } from "@/components/shared/BrandEmblem";

interface LeaderTradingCardProps {
  name: string;
  position: string;
  period: string;
  photoUrl: string;
  stickerText?: string;
  hashtag?: string;
}

export function LeaderTradingCard({
  name,
  position,
  period,
  photoUrl,
  stickerText = "ERA BARU",
  hashtag = "#PelajarJateng",
}: LeaderTradingCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div className="gz-ketum-w relative mx-auto w-full max-w-[390px]">
      {/* External Rotating Sun Burst & Stickers */}
      <AsteriskBurst
        size={120}
        className="animate-spin-slow pointer-events-none absolute -right-6 -bottom-6 z-0 opacity-95"
      />
      <span className="gz-stiker absolute -top-4 -left-3 z-20">{stickerText}</span>
      <span className="gz-ping absolute top-1/2 -right-5 z-20 hidden sm:inline-flex">{hashtag}</span>

      {/* Interactive 3D Tilting Glossy Frame */}
      <div
        className="gz-ketum relative z-10"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <div
          className="relative aspect-[4/5] w-full overflow-hidden rounded-[30px]"
          style={{
            background:
              "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0, rgba(255,255,255,0.03) 8px, transparent 8px, transparent 16px), linear-gradient(155deg, var(--brand-dark) 0%, var(--brand-ink) 65%, var(--brand-ink-deep) 100%)",
          }}
        >
          {/* Decorative Corner Doodles */}
          <span className="pointer-events-none absolute top-4 left-4 text-xl text-brand-accent/85" aria-hidden="true">✦</span>
          <span className="pointer-events-none absolute top-5 right-5 text-2xl text-brand-tint/70" aria-hidden="true">👑</span>

          {/* Portrait Photo */}
          <img
            src={photoUrl}
            alt={`Potret ${name}, ${position}`}
            className="h-full w-full object-cover object-top"
          />

          {/* Bottom Scrim */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
            style={{
              background: "linear-gradient(180deg, transparent 0%, rgba(var(--brand-ink-rgb),0.92) 72%)",
            }}
          />

          {/* Radial Pointer Spotlight Glare */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), transparent 55%)`,
            }}
          />

          {/* Frosted Glass Bottom Nameplate */}
          <div className="g-glass absolute inset-x-3 bottom-3 rounded-[24px] p-4 text-white">
            <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-brand-accent px-2.5 py-0.5 text-[11px] font-extrabold text-brand-ink">
                {position}
              </span>
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold text-white">
                {period}
              </span>
            </div>
            <div
              className="text-[32px] leading-none tracking-[0.02em] text-white uppercase"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {name}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
