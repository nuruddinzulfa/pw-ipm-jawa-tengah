"use client";

import React, { useState } from "react";
import type { MovementPillar } from "@/types/domain";

export function PilarStoriesWidget({ pillars }: { pillars: MovementPillar[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = pillars[activeIdx] ?? pillars[0];

  const next = () => setActiveIdx((i) => (i + 1) % pillars.length);
  const prev = () => setActiveIdx((i) => (i - 1 + pillars.length) % pillars.length);

  return (
    <div className="rounded-[24px] bg-gradient-to-br from-brand-ink to-brand-dark p-5 text-white">
      {/* Instagram-Stories style 4 progress bars */}
      <div className="mb-4 grid grid-cols-4 gap-1.5">
        {pillars.map((p, idx) => (
          <button
            key={p.number}
            type="button"
            onClick={() => setActiveIdx(idx)}
            aria-label={`Lihat pilar ${p.number}: ${p.title}`}
            className="h-1.5 overflow-hidden rounded-full bg-white/25 p-0 border-0"
          >
            <span
              className={`block h-full rounded-full transition-all duration-300 ${
                idx <= activeIdx ? "w-full bg-brand-accent" : "w-0 bg-brand-accent"
              }`}
            />
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between text-[12px] font-bold text-brand-tint">
        <span>PILAR {current.number} / 0{pillars.length}</span>
        <span>PW IPM JATENG</span>
      </div>

      <h3
        className="mt-3 mb-2 text-[34px] leading-none font-normal text-brand-accent"
        style={{ fontFamily: "var(--font-judul)" }}
      >
        {current.title}
      </h3>
      <p className="m-0 text-[13.5px] leading-relaxed font-medium text-white/90">
        {current.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {current.highlights.map((h) => (
          <span
            key={h}
            className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-brand-highlight"
          >
            ✦ {h}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-3">
        <button
          type="button"
          onClick={prev}
          className="rounded-full bg-white/15 px-3 py-1 text-[12px] font-bold text-white hover:bg-white/25"
        >
          ← Sebelumnya
        </button>
        <button
          type="button"
          onClick={next}
          className="rounded-full bg-brand-accent px-3 py-1 text-[12px] font-extrabold text-brand-ink hover:bg-brand-highlight"
        >
          Lanjut →
        </button>
      </div>
    </div>
  );
}

const BRAND_SWATCHES = [
  { name: "Terracotta Bata", hex: "#C2410C", text: "#FFFFFF", role: "CTA Primer, Tag, Gelombang" },
  { name: "Sogan AA", hex: "#9A3412", text: "#FFFFFF", role: "Nav Aktif & Aksesibilitas" },
  { name: "Espresso Sogan", hex: "#2E140B", text: "#FFFFFF", role: "Teks, Border, Banner & Footer" },
  { name: "Emas Pelajar", hex: "#F5B700", text: "#2E140B", role: "Stiker, CTA Emas, Highlight" },
  { name: "Krem Pasir", hex: "#FFF7ED", text: "#2E140B", role: "Pita Section 72px" },
  { name: "Peach Lembut", hex: "#FFEDD5", text: "#2E140B", role: "Badge & Lingkaran Ikon" },
];

export function ColorIdentitySwatches() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyColor = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      setCopiedHex(hex);
    }
  };

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {BRAND_SWATCHES.map((s) => (
        <button
          key={s.hex}
          type="button"
          onClick={() => copyColor(s.hex)}
          className="group overflow-hidden rounded-[26px_26px_26px_8px] border-2 border-brand-ink bg-white text-left shadow-[4px_4px_0_var(--brand-ink)] transition hover:-translate-y-1"
        >
          <div
            className="flex h-24 items-end justify-between p-3"
            style={{ backgroundColor: s.hex, color: s.text }}
          >
            <span className="text-[12px] font-extrabold">
              {copiedHex === s.hex ? "✓ Tersalin!" : s.hex}
            </span>
          </div>
          <div className="p-3">
            <div className="text-[13.5px] font-extrabold text-brand-ink">{s.name}</div>
            <div className="mt-0.5 text-[11.5px] font-semibold text-brand-aa">{s.role}</div>
          </div>
        </button>
      ))}
    </div>
  );
}
