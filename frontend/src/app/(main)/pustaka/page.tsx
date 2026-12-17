import type { Metadata } from "next";
import React from "react";
import { PustakaExplorer } from "@/components/pustaka/PustakaExplorer";
import { DarkCtaBanner } from "@/components/shared/DarkCtaBanner";
import { InnerHero } from "@/components/shared/InnerHero";
import { getDigitalLibraries } from "@/lib/repositories/content-repository";

export const metadata: Metadata = {
  title: "Pustaka Digital",
  description: "Repositori dokumen organisasi, modul kaderisasi, panduan kegiatan, dan ebook pelajar PW IPM Jawa Tengah.",
};

export default function PustakaPage() {
  const items = getDigitalLibraries();

  return (
    <>
      <InnerHero
        eyebrow="PUSTAKA DIGITAL • REPOSITORI TERBUKA"
        titleLine1="PUSTAKA"
        titleLine2="PELAJAR JATENG"
        description="Unduh gratis Tanfidz Musywil, buku saku Sistem Perkaderan IPM (SPI), panduan visual bidang, hingga antologi esai karya pelajar se-Jawa Tengah."
        chips={["Unduh Gratis PDF", "Kurasi Lintas Bidang", "Terbuka untuk Pelajar"]}
        topSticker="UNDUH GRATIS"
        bottomSticker="BACA ONLINE"
        rightWidget={
          <div className="rounded-[24px] bg-brand-surface p-5">
            {/* Custom SVG Bookshelf Motif matching ipmlamongan.my.id /pustaka */}
            <div className="flex items-end justify-center gap-3 pb-3 border-b-4 border-brand-ink">
              <div className="flex h-28 w-12 items-center justify-center rounded-t-xl border-2 border-brand-ink bg-brand-primary text-white font-bold text-xs [writing-mode:vertical-rl]">
                TANFIDZ
              </div>
              <div className="flex h-36 w-14 items-center justify-center rounded-t-xl border-2 border-brand-ink bg-brand-ink text-brand-accent font-bold text-xs [writing-mode:vertical-rl]">
                MODUL SPI
              </div>
              <div className="flex h-24 w-12 items-center justify-center rounded-t-xl border-2 border-brand-ink bg-brand-accent text-brand-ink font-bold text-xs [writing-mode:vertical-rl]">
                BRANDING
              </div>
              <div className="flex h-32 w-12 -rotate-6 items-center justify-center rounded-t-xl border-2 border-brand-ink bg-white text-brand-ink font-bold text-xs [writing-mode:vertical-rl]">
                ANTOLOGI
              </div>
            </div>
            <div className="mt-3 text-center text-[13px] font-extrabold text-brand-ink">
              📚 {items.length} Koleksi Dokumen Siap Baca
            </div>
          </div>
        }
      />

      <PustakaExplorer items={items} />

      <DarkCtaBanner />
    </>
  );
}
