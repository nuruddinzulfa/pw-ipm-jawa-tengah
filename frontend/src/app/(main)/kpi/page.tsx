import type { Metadata } from "next";
import React from "react";
import { KpiPublicExplorer } from "@/components/kpi/KpiPublicExplorer";
import { DarkCtaBanner } from "@/components/shared/DarkCtaBanner";
import { InnerHero } from "@/components/shared/InnerHero";
import { getDepartments, getPublicKpis } from "@/lib/repositories/content-repository";

export const metadata: Metadata = {
  title: "KPI Organisasi Publik",
  description: "Transparansi capaian indikator kinerja PW IPM Jawa Tengah dan bidang yang terverifikasi.",
};

export default function KpiPage() {
  const kpis = getPublicKpis();
  const departments = getDepartments();
  const avgPct =
    kpis.length > 0
      ? Math.round(kpis.reduce((sum, item) => sum + item.percentage, 0) / kpis.length)
      : 0;

  return (
    <>
      <InnerHero
        eyebrow="TRANSPARANSI KINERJA • KPI ORGANISASI"
        titleLine1="KPI PUBLIK"
        titleLine2="PW IPM JATENG"
        description="Ruang keterbukaan capaian kinerja PW IPM Jawa Tengah dan bidang-bidang yang telah diverifikasi pimpinan. Terukur, akuntabel, dan adaptif mengikuti pedoman PWM."
        chips={["Approved & Public Only", "Bukti Internal Privat", "Fleksibel Pedoman PWM"]}
        topSticker="VERIFIED"
        bottomSticker="AKUNTABEL"
        rightWidget={
          <div className="rounded-[24px] bg-gradient-to-br from-brand-ink to-brand-dark p-5 text-white">
            <div className="text-[12px] font-extrabold tracking-wide text-brand-tint uppercase">
              📊 Ringkasan Periode Aktif
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span
                className="text-[68px] leading-none text-brand-accent"
                style={{ fontFamily: "var(--font-judul)" }}
              >
                {avgPct}%
              </span>
              <span className="text-[14px] font-bold text-white/85">Rata-rata realisasi</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5 text-center">
              <div className="rounded-2xl bg-white/12 p-3">
                <div
                  className="text-[32px] leading-none text-brand-accent"
                  style={{ fontFamily: "var(--font-judul)" }}
                >
                  {kpis.length}
                </div>
                <div className="mt-0.5 text-[11.5px] font-bold text-brand-tint">Indikator Publik</div>
              </div>
              <div className="rounded-2xl bg-white/12 p-3">
                <div
                  className="text-[32px] leading-none text-white"
                  style={{ fontFamily: "var(--font-judul)" }}
                >
                  100%
                </div>
                <div className="mt-0.5 text-[11.5px] font-bold text-brand-tint">Terverifikasi</div>
              </div>
            </div>
          </div>
        }
      />

      <KpiPublicExplorer kpis={kpis} departments={departments} />

      <DarkCtaBanner />
    </>
  );
}
