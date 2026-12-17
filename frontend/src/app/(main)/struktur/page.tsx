import type { Metadata } from "next";
import React from "react";
import { DarkCtaBanner } from "@/components/shared/DarkCtaBanner";
import { InnerHero } from "@/components/shared/InnerHero";
import { StrukturExplorer } from "@/components/struktur/StrukturExplorer";
import { ORGANIZATION_MEMBERS } from "@/lib/data/seed-data";
import { getDepartments, getOrganizationPeriods } from "@/lib/repositories/content-repository";

export const metadata: Metadata = {
  title: "Struktur Pimpinan",
  description: "Susunan Pimpinan Harian dan 10 Bidang PW IPM Jawa Tengah Periode 2026–2028.",
};

export default function StrukturPage() {
  const periods = getOrganizationPeriods();
  const departments = getDepartments();

  return (
    <>
      <InnerHero
        eyebrow="STRUKTUR KEPENGURUSAN • PW IPM JAWA TENGAH"
        titleLine1="KENALAN SAMA"
        titleLine2="PENGURUS PW"
        description="Kolaborasi Pimpinan Harian dan 10 Bidang penggerak yang melayani 35 Pimpinan Daerah se-Jawa Tengah dalam satu ekosistem digital terintegrasi."
        primaryCta={{ label: "Pimpinan Harian", href: "#pimpinan" }}
        secondaryCta={{ label: "Lihat 10 Bidang", href: "#bidang" }}
        chips={["Periode 2026–2028", `${departments.length} Bidang Kerja`, "Arsip Periode Tersedia"]}
        topSticker="SOLID"
        bottomSticker="10 BIDANG"
        rightWidget={
          <div className="grid grid-cols-2 gap-2.5">
            {departments.slice(0, 6).map((dept, idx) => (
              <div
                key={dept.id}
                className={`rounded-2xl border-2 border-brand-ink p-3 ${
                  idx % 3 === 0
                    ? "bg-brand-accent text-brand-ink"
                    : idx % 3 === 1
                      ? "bg-brand-ink text-white"
                      : "bg-brand-surface text-brand-ink"
                }`}
              >
                <div className="text-xl">{dept.emoji}</div>
                <div
                  className="mt-1 text-[20px] leading-none"
                  style={{ fontFamily: "var(--font-judul)" }}
                >
                  {dept.shortName}
                </div>
              </div>
            ))}
          </div>
        }
      />

      <StrukturExplorer
        periods={periods}
        allMembers={ORGANIZATION_MEMBERS}
        departments={departments}
      />

      <DarkCtaBanner />
    </>
  );
}
