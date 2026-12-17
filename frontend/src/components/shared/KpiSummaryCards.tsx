import Link from "next/link";
import React from "react";
import type { PublicKpiIndicator } from "@/types/domain";

export function KpiSummaryCards({
  kpis,
  compact = false,
}: {
  kpis: PublicKpiIndicator[];
  compact?: boolean;
}) {
  if (kpis.length === 0) {
    return (
      <div className="gz-card-neo p-8 text-center">
        <span className="text-3xl">📊</span>
        <h3
          className="mt-2 mb-1 text-[30px] font-normal text-brand-ink"
          style={{ fontFamily: "var(--font-judul)" }}
        >
          BELUM ADA KPI PUBLIK TERVERIFIKASI
        </h3>
        <p className="mx-auto max-w-[520px] text-[14.5px] font-semibold text-brand-ink/80">
          Data KPI hanya ditampilkan di sini setelah diajukan oleh bidang, diverifikasi Super Admin,
          dan disetujui visibilitas publiknya.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {kpis.map((kpi, idx) => {
        const isDark = idx % 3 === 1;
        const isYellow = idx % 3 === 2;
        const cardStyle = isDark
          ? "bg-brand-ink text-white border-brand-ink shadow-[7px_7px_0_var(--brand-accent)]"
          : isYellow
            ? "bg-brand-accent text-brand-ink border-brand-ink shadow-[7px_7px_0_var(--brand-ink)]"
            : "bg-white text-brand-ink border-brand-ink shadow-[7px_7px_0_var(--brand-ink)]";

        return (
          <article
            key={kpi.id}
            className={`rounded-[36px_36px_36px_10px] border-[2.5px] p-6 transition-transform hover:-translate-y-1 sm:p-7 ${cardStyle}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-3 py-0.5 text-[11.5px] font-extrabold ${
                    isDark
                      ? "bg-brand-accent text-brand-ink"
                      : isYellow
                        ? "bg-brand-ink text-white"
                        : "bg-brand-tint text-brand-ink"
                  }`}
                >
                  {kpi.code}
                </span>
                {kpi.departmentSlug ? (
                  <Link
                    href={`/bidang/${kpi.departmentSlug}`}
                    className={`rounded-full px-3 py-0.5 text-[11.5px] font-bold underline-offset-2 hover:underline ${
                      isDark ? "bg-white/15 text-brand-tint" : "bg-white/80 text-brand-ink"
                    }`}
                  >
                    {kpi.departmentName}
                  </Link>
                ) : (
                  <span
                    className={`rounded-full px-3 py-0.5 text-[11.5px] font-bold ${
                      isDark ? "bg-white/15 text-brand-tint" : "bg-brand-surface text-brand-aa"
                    }`}
                  >
                    {kpi.departmentName}
                  </span>
                )}
              </div>

              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                  isDark ? "bg-brand-primary text-white" : "bg-brand-aa text-white"
                }`}
              >
                ✓ Approved & Public
              </span>
            </div>

            <div className="mt-4 flex items-end justify-between gap-4">
              <h3
                className="m-0 text-[clamp(24px,2.5vw,32px)] leading-[1.06] font-normal"
                style={{ fontFamily: "var(--font-judul)" }}
              >
                {kpi.name}
              </h3>
              <span
                className={`shrink-0 text-[48px] leading-none font-normal ${
                  isDark ? "text-brand-accent" : "text-brand-ink"
                }`}
                style={{ fontFamily: "var(--font-judul)" }}
              >
                {kpi.percentage}%
              </span>
            </div>

            {/* Neo-Brutalist Progress Bar */}
            <div
              className={`mt-4 h-4 w-full overflow-hidden rounded-full border-2 ${
                isDark ? "border-white/40 bg-white/15" : "border-brand-ink bg-white"
              }`}
              role="progressbar"
              aria-valuenow={kpi.percentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Capaian ${kpi.name}: ${kpi.percentage}%`}
            >
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isDark ? "bg-brand-accent" : isYellow ? "bg-brand-ink" : "bg-brand-primary"
                }`}
                style={{ width: `${Math.min(100, kpi.percentage)}%` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px] font-bold">
              <span>
                Realisasi:{" "}
                <strong>
                  {kpi.realizationValue} / {kpi.targetValue} {kpi.unit}
                </strong>
              </span>
              <span className={isDark ? "text-brand-tint" : "opacity-80"}>
                {kpi.periodName} • Verifikasi {kpi.verifiedAt}
              </span>
            </div>

            {!compact && (
              <p
                className={`mt-3 mb-0 border-t border-dashed pt-3 text-[13.5px] font-medium ${
                  isDark
                    ? "border-white/25 text-white/85"
                    : "border-brand-ink/20 text-brand-ink/85"
                }`}
              >
                {kpi.note}
              </p>
            )}
          </article>
        );
      })}
    </div>
  );
}
