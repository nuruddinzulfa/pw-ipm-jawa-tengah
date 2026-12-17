"use client";

import React, { useMemo, useState } from "react";
import { KpiSummaryCards } from "@/components/shared/KpiSummaryCards";
import type { Department, PublicKpiIndicator } from "@/types/domain";

interface KpiPublicExplorerProps {
  kpis: PublicKpiIndicator[];
  departments: Department[];
}

export function KpiPublicExplorer({ kpis, departments }: KpiPublicExplorerProps) {
  const [scope, setScope] = useState<string>("all");

  const filtered = useMemo(() => {
    if (scope === "all") return kpis;
    if (scope === "pw") return kpis.filter((k) => k.departmentSlug === null);
    return kpis.filter((k) => k.departmentSlug === scope);
  }, [kpis, scope]);

  const activeDepts = departments.filter((d) => d.site.status === "active");

  return (
    <section className="gz-sek pt-4">
      <div className="mx-auto max-w-[1280px]">
        {/* Governance & Privacy Callout (BR-11..BR-13, BR-17) */}
        <div className="mb-8 rounded-[30px_30px_30px_10px] border-2 border-brand-ink bg-brand-highlight p-5 shadow-[5px_5px_0_var(--brand-ink)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[13px] font-extrabold tracking-wide text-brand-ink uppercase">
                🔒 Prinsip Transparansi & Privasi KPI (BR-12 & BR-13)
              </div>
              <p className="mt-1 mb-0 text-[14px] font-semibold text-brand-ink/90">
                Halaman ini hanya menampilkan indikator yang telah lolos{" "}
                <strong>Verifikasi Super Admin (Approved)</strong> dan secara terpisah disetujui
                untuk publik (<strong>Public</strong>). File bukti pendukung internal tetap bersifat
                privat dan struktur indikator fleksibel mengikuti pedoman resmi PWM.
              </p>
            </div>
          </div>
        </div>

        {/* Scope Filter Pills */}
        <div className="mb-8 flex flex-wrap items-center gap-2.5">
          {[
            { key: "all", label: "Semua Capaian" },
            { key: "pw", label: "Tingkat PW" },
            ...activeDepts.map((d) => ({ key: d.slug, label: `${d.emoji} ${d.shortName}` })),
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setScope(tab.key)}
              className={`rounded-full border-2 border-brand-ink px-4 py-2 text-[13.5px] font-extrabold transition ${
                scope === tab.key
                  ? "bg-brand-aa text-white shadow-[0_3px_0_var(--brand-ink)]"
                  : "bg-white text-brand-ink hover:bg-brand-tint"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <KpiSummaryCards kpis={filtered} />
      </div>
    </section>
  );
}
