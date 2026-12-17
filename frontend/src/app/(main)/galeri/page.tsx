import type { Metadata } from "next";
import React from "react";
import { GaleriExplorer } from "@/components/galeri/GaleriExplorer";
import { DarkCtaBanner } from "@/components/shared/DarkCtaBanner";
import { InnerHero } from "@/components/shared/InnerHero";
import { getDepartments, getGalleries } from "@/lib/repositories/content-repository";

export const metadata: Metadata = {
  title: "Galeri Dokumentasi",
  description: "Album scrapbook foto dokumentasi kegiatan PW IPM Jawa Tengah dan seluruh bidang.",
};

export default function GaleriPage() {
  const items = getGalleries();
  const departments = getDepartments();

  return (
    <>
      <InnerHero
        eyebrow="GALERI DOKUMENTASI • ALBUM KADER"
        titleLine1="GALERI"
        titleLine2="PELAJAR JATENG"
        description="Kumpulan potret hangat kaderisasi, literasi, tech lab, hingga aksi hijau dari seluruh pergerakan PW IPM Jawa Tengah. Klik foto untuk membuka lightbox dan mengunduh."
        chips={["Album Scrapbook", "Filter Bidang", "Lightbox Resolusi Penuh"]}
        topSticker="MOMEN SERU"
        bottomSticker="DOWNLOAD"
        rightWidget={
          <div className="relative overflow-hidden rounded-[22px] border-2 border-brand-ink bg-brand-surface p-2.5">
            <img
              src={items[0]?.imageUrl ?? "/images/muswil-conference.jpg"}
              alt="Cuplikan album galeri PW IPM Jawa Tengah"
              className="aspect-[4/3] w-full rounded-[16px] object-cover"
            />
            <div className="mt-2.5 flex items-center justify-between px-1">
              <span className="text-[13px] font-extrabold text-brand-ink">
                📸 {items.length} Momen Terdokumentasi
              </span>
              <span className="rounded-full bg-brand-accent px-2.5 py-0.5 text-[11px] font-extrabold text-brand-ink">
                2026
              </span>
            </div>
          </div>
        }
      />

      <GaleriExplorer items={items} departments={departments} />

      <DarkCtaBanner />
    </>
  );
}
