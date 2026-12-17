import type { Metadata } from "next";
import Link from "next/link";
import React, { Suspense } from "react";
import { MediaExplorer } from "@/components/media/MediaExplorer";
import { DarkCtaBanner } from "@/components/shared/DarkCtaBanner";
import { InnerHero } from "@/components/shared/InnerHero";
import { getDepartments, getPublications } from "@/lib/repositories/content-repository";

export const metadata: Metadata = {
  title: "Media & Publikasi",
  description: "Berita, artikel, dan opini pelajar lintas bidang PW IPM Jawa Tengah.",
};

export default function MediaPage() {
  const publications = getPublications();
  const departments = getDepartments();
  const topRead = [...publications].sort((a, b) => b.views - a.views).slice(0, 3);

  return (
    <>
      <InnerHero
        eyebrow="MEDIA & PUBLIKASI • PENCARIAN GLOBAL"
        titleLine1="KABAR &"
        titleLine2="TULISAN JATENG"
        description="Berita kegiatan, artikel literasi, hingga opini kritis dari PW IPM Jawa Tengah dan seluruh bidang dalam satu halaman pencarian lintas bidang."
        chips={["Pencarian Lintas Bidang", "Berita, Artikel & Opini", "Terverifikasi & Publik"]}
        topSticker="FRESH"
        bottomSticker="BACA YUK"
        rightWidget={
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[12px] font-extrabold tracking-wide text-brand-aa uppercase">
                🔥 Lagi rame dibaca
              </span>
              <span className="rounded-full bg-brand-tint px-2.5 py-0.5 text-[11px] font-bold text-brand-ink">
                Top 3
              </span>
            </div>
            <div className="space-y-2.5">
              {topRead.map((item, idx) => (
                <Link
                  key={item.id}
                  href={`/media/${item.slug}`}
                  className="flex items-start gap-3 rounded-2xl border border-brand-border bg-brand-surface/70 p-2.5 transition hover:bg-brand-highlight"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-brand-ink bg-brand-accent text-[12px] font-extrabold text-brand-ink">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="line-clamp-2 text-[13px] leading-snug font-bold text-brand-ink">
                      {item.title}
                    </div>
                    <div className="mt-1 text-[11px] font-semibold text-brand-aa">
                      {item.departmentName} • 👁 {item.views}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        }
      />

      <Suspense
        fallback={
          <div className="gz-sek text-center font-bold text-brand-ink">Memuat publikasi...</div>
        }
      >
        <MediaExplorer publications={publications} departments={departments} />
      </Suspense>

      <DarkCtaBanner
        title="PUNYA TULISAN ATAU KABAR DAERAH?"
        description="Kirim karya esai, opini pelajar, atau liputan kegiatan ranting/daerahmu untuk diterbitkan di kanal media PW IPM Jawa Tengah."
      />
    </>
  );
}
