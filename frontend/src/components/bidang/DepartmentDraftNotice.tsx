import Link from "next/link";
import React from "react";
import type { Department } from "@/types/domain";

interface DepartmentDraftNoticeProps {
  dept: Department;
  mainSiteHref: string;
  periodLabel: string;
}

export function DepartmentDraftNotice({
  dept,
  mainSiteHref,
  periodLabel,
}: DepartmentDraftNoticeProps) {
  return (
    <section className="gz-sek">
      <div className="mx-auto max-w-[880px]">
        <div className="gz-card-neo-kuning p-8 sm:p-12">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span className="gz-label">
              {dept.emoji} {dept.shortName} • PW IPM JAWA TENGAH
            </span>
            <span className="rounded-full border-2 border-brand-ink bg-brand-highlight px-3.5 py-1 text-[12px] font-extrabold text-brand-ink uppercase">
              Status Subwebsite:{" "}
              {dept.site.status === "draft" ? "Dalam Persiapan" : "Nonaktif Sementara"}
            </span>
          </div>

          <h1 className="gz-h mt-2">{dept.name}</h1>
          <p className="mt-4 text-[16px] leading-relaxed font-semibold text-brand-ink/90">
            {dept.description}
          </p>

          <div className="my-6 rounded-[24px] border-2 border-brand-border bg-brand-surface p-5">
            <div className="text-[13px] font-extrabold text-brand-aa uppercase">
              🚧 Peluncuran Bertahap Shared Platform
            </div>
            <p className="mt-1.5 mb-0 text-[14.5px] font-semibold text-brand-ink">
              Subwebsite <strong>{dept.site.subdomain}</strong> sedang disiapkan konten dan
              administrator bidangnya. Sementara waktu, kamu tetap dapat melihat struktur pengurus
              bidang di bawah ini atau menjelajahi subwebsite bidang tahap pertama yang sudah aktif
              (Bidang TI, Perkaderan, dan PIP).
            </p>
          </div>

          {dept.site.focusAreas.length > 0 && (
            <div className="mb-6">
              <div className="mb-2 text-[13px] font-extrabold text-brand-ink">
                Fokus Gerak {dept.shortName}:
              </div>
              <div className="flex flex-wrap gap-2">
                {dept.site.focusAreas.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border-2 border-brand-ink bg-brand-tint px-3.5 py-1 text-[13px] font-bold text-brand-ink"
                  >
                    ✦ {f}
                  </span>
                ))}
              </div>
            </div>
          )}

          {dept.members.length > 0 && (
            <div className="mb-7">
              <div className="mb-2.5 text-[13px] font-extrabold text-brand-ink">
                Pengurus {dept.shortName} ({periodLabel}):
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {dept.members.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-2xl border-2 border-brand-border bg-white px-4 py-3"
                  >
                    <div className="text-[14.5px] font-extrabold text-brand-ink">{m.name}</div>
                    <div className="text-[12.5px] font-bold text-brand-aa">{m.position}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <Link href={mainSiteHref} className="gz-tbl">
              ← Kembali ke Portal PW
            </Link>
            <Link href="/bidang/ti" className="gz-tbl kuning">
              Lihat Subweb Bidang TI →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
