import Link from "next/link";
import React from "react";
import { AsteriskBurst } from "@/components/shared/BrandEmblem";

interface InnerHeroProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  chips?: string[];
  topSticker?: string;
  bottomSticker?: string;
  rightWidget: React.ReactNode;
}

export function InnerHero({
  eyebrow,
  titleLine1,
  titleLine2,
  description,
  primaryCta,
  secondaryCta,
  chips,
  topSticker = "JATENG",
  bottomSticker = "TERBUKA",
  rightWidget,
}: InnerHeroProps) {
  return (
    <section className="relative overflow-x-clip px-[var(--sisi)] pt-10 pb-16 lg:pt-14 lg:pb-20">
      <div className="gz-blob a" aria-hidden="true" />
      <div className="gz-blob b" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        {/* Left Column */}
        <div>
          <span className="gz-label">{eyebrow}</span>
          <h1 className="gz-judul gz-judul-inner">
            <span className="baris-1">{titleLine1}</span>
            <span className="baris-2">{titleLine2}</span>
          </h1>
          <p className="mt-5 max-w-[540px] text-[16px] leading-[1.65] font-semibold text-brand-ink/90">
            {description}
          </p>

          {(primaryCta || secondaryCta) && (
            <div className="mt-7 flex flex-wrap gap-3.5">
              {primaryCta && (
                <Link href={primaryCta.href} className="gz-tbl">
                  {primaryCta.label}
                </Link>
              )}
              {secondaryCta && (
                <Link href={secondaryCta.href} className="gz-tbl putih">
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}

          {chips && chips.length > 0 && (
            <ul className="mt-7 flex flex-wrap gap-2.5 list-none p-0">
              {chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border-2 border-brand-border bg-white/85 px-4 py-1.5 text-[13px] font-bold text-brand-ink"
                >
                  {chip}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Right Neo-Brutalist Tilted Widget Card */}
        <div className="relative mx-auto w-full max-w-[430px] py-4">
          <AsteriskBurst
            size={150}
            className="animate-spin-slow pointer-events-none absolute -top-6 -right-4 z-0 opacity-90"
          />
          <span className="gz-stiker absolute -top-2 -left-2 z-20">{topSticker}</span>
          <span className="gz-stiker hijau absolute -right-2 -bottom-2 z-20">{bottomSticker}</span>

          <div className="relative z-10 rotate-[1.4deg] rounded-[34px] border-[3px] border-brand-ink bg-white p-6 shadow-[10px_10px_0_var(--brand-ink)]">
            {rightWidget}
          </div>
        </div>
      </div>
    </section>
  );
}
