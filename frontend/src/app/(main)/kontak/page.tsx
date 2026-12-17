import type { Metadata } from "next";
import React from "react";
import { KontakInteractive } from "@/components/kontak/KontakInteractive";
import { InnerHero } from "@/components/shared/InnerHero";
import { getOrganizationProfile } from "@/lib/repositories/content-repository";

export const metadata: Metadata = {
  title: "Kontak & Sekretariat",
  description: "Kanal komunikasi resmi, alamat sekretariat, dan formulir kolaborasi PW IPM Jawa Tengah.",
};

export default function KontakPage() {
  const profile = getOrganizationProfile();

  return (
    <>
      <InnerHero
        eyebrow="KONTAK RESMI • SEKRETARIAT PW IPM JATENG"
        titleLine1="YUK NGOBROL"
        titleLine2="SAMA KAMI"
        description="Mau silaturahmi ke Gedung Dakwah Semarang, koordinasi Pimpinan Daerah, atau ajak kolaborasi lintas sekolah? Hubungi kanal resmi kami di bawah ini."
        chips={[profile.contact.officeHours, "Semarang, Jawa Tengah", "Terbuka untuk Mitra"]}
        topSticker="BALAS CEPAT"
        bottomSticker="NO RIBET"
        rightWidget={
          <div className="rounded-[24px] bg-brand-surface p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-3 py-1 text-[12px] font-extrabold text-brand-ink">
                <span className="h-2.5 w-2.5 rounded-full bg-brand-primary" />
                Admin Sekretariat Siap Bantu
              </span>
            </div>
            <p className="mt-4 mb-2 text-[14px] font-bold text-brand-ink">
              “Halo sobat! Ada undangan, surat, atau ide kolaborasi bidang yang mau dibahas?”
            </p>
            <div className="text-[12.5px] font-semibold text-brand-aa">
              Jam layanan: {profile.contact.officeHours}
            </div>
          </div>
        }
      />

      <KontakInteractive contact={profile.contact} />
    </>
  );
}
