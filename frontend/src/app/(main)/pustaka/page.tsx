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
          <div className="rounded-[24px] bg-[#F3F9E8] p-5">
            {/* Custom SVG Bookshelf Motif matching ipmlamongan.my.id /pustaka */}
            <div className="flex items-end justify-center gap-3 pb-3 border-b-4 border-[#114E0E]">
              <div className="flex h-28 w-12 items-center justify-center rounded-t-xl border-2 border-[#114E0E] bg-[#5CAF04] text-white font-bold text-xs [writing-mode:vertical-rl]">
                TANFIDZ
              </div>
              <div className="flex h-36 w-14 items-center justify-center rounded-t-xl border-2 border-[#114E0E] bg-[#114E0E] text-[#F6BE07] font-bold text-xs [writing-mode:vertical-rl]">
                MODUL SPI
              </div>
              <div className="flex h-24 w-12 items-center justify-center rounded-t-xl border-2 border-[#114E0E] bg-[#F6BE07] text-[#114E0E] font-bold text-xs [writing-mode:vertical-rl]">
                BRANDING
              </div>
              <div className="flex h-32 w-12 -rotate-6 items-center justify-center rounded-t-xl border-2 border-[#114E0E] bg-white text-[#114E0E] font-bold text-xs [writing-mode:vertical-rl]">
                ANTOLOGI
              </div>
            </div>
            <div className="mt-3 text-center text-[13px] font-extrabold text-[#114E0E]">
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
