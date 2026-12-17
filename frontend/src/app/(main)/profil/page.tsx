import type { Metadata } from "next";
import React from "react";
import {
  ColorIdentitySwatches,
  PilarStoriesWidget,
} from "@/components/profil/ProfilInteractiveWidgets";
import { DarkCtaBanner } from "@/components/shared/DarkCtaBanner";
import { InnerHero } from "@/components/shared/InnerHero";
import { getOrganizationProfile } from "@/lib/repositories/content-repository";

export const metadata: Metadata = {
  title: "Profil Organisasi",
  description: "Sejarah, visi misi, arah gerak, hierarki, dan identitas visual PW IPM Jawa Tengah.",
};

const HIERARCHY_TIERS = [
  { code: "PP IPM", label: "Pimpinan Pusat", desc: "Tingkat Nasional", current: false },
  { code: "PW IPM", label: "Pimpinan Wilayah", desc: "Provinsi Jawa Tengah (Kita di sini!)", current: true },
  { code: "PD IPM", label: "Pimpinan Daerah", desc: "35 Kabupaten / Kota se-Jateng", current: false },
  { code: "PC IPM", label: "Pimpinan Cabang", desc: "Tingkat Kecamatan", current: false },
  { code: "PR IPM", label: "Pimpinan Ranting", desc: "Sekolah, Madrasah & Desa", current: false },
];

export default function ProfilPage() {
  const profile = getOrganizationProfile();

  return (
    <>
      <InnerHero
        eyebrow="PROFIL ORGANISASI • PW IPM JAWA TENGAH"
        titleLine1="TENTANG"
        titleLine2="IPM JATENG"
        description="Berangkat dari Surakarta — kota kelahiran IPM tahun 1961 — kami merawat semangat pelajar Muhammadiyah yang berilmu, inklusif, dan siap menjawab tantangan zaman."
        primaryCta={{ label: "Lihat Struktur PW", href: "/struktur" }}
        secondaryCta={{ label: "Visi & Misi", href: "#visi-misi" }}
        chips={["Lahir 18 Juli 1961", "35 Pimpinan Daerah", profile.periodLabel]}
        topSticker="SEJAK 1961"
        bottomSticker="SURAKARTA"
        rightWidget={<PilarStoriesWidget pillars={profile.pillars} />}
      />

      {/* Sejarah & Visi Misi */}
      <section id="visi-misi" className="gz-sek gz-krem">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="gz-card-neo p-7 sm:p-9">
              <span className="rounded-full bg-[#E4F3CF] px-3 py-1 text-[12px] font-extrabold text-[#114E0E]">
                SEJARAH SINGKAT
              </span>
              <h2 className="gz-h mt-3">RUMAH KELAHIRAN IPM</h2>
              <p className="mt-5 text-[15.5px] leading-[1.75] font-medium text-[#114E0E]/90">
                {profile.history}
              </p>
            </div>

            <div className="rounded-[34px_34px_34px_10px] border-[2.5px] border-[#114E0E] bg-[#114E0E] p-7 text-white shadow-[8px_8px_0_#F6BE07] sm:p-9">
              <span className="rounded-full bg-[#F6BE07] px-3 py-1 text-[12px] font-extrabold text-[#114E0E]">
                VISI & MISI {profile.periodLabel}
              </span>
              <h2
                className="mt-3 mb-3 text-[44px] leading-none font-normal text-[#F6BE07]"
                style={{ fontFamily: "var(--font-judul)" }}
              >
                VISI GERAKAN
              </h2>
              <p className="text-[16px] leading-relaxed font-semibold text-white">
                “{profile.vision}”
              </p>
              <ul className="mt-5 space-y-2.5 pl-0 list-none">
                {profile.missions.map((m, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[14.5px] font-medium text-[#E4F3CF]">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F6BE07] text-[12px] font-extrabold text-[#114E0E]">
                      {idx + 1}
                    </span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Hierarki 5 Tingkatan IPM */}
      <section id="hierarki" className="gz-sek">
        <div className="mx-auto max-w-[1280px]">
          <div className="gz-kepala">
            <div>
              <h2 className="gz-h">STRUKTUR TINGKATAN IPM</h2>
              <p className="gz-sub">
                Posisi PW IPM Jawa Tengah dalam ekosistem kepemimpinan Ikatan Pelajar Muhammadiyah.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {HIERARCHY_TIERS.map((tier) => (
              <div
                key={tier.code}
                className={`rounded-[28px_28px_28px_8px] border-2 border-[#114E0E] p-5 ${
                  tier.current
                    ? "bg-[#F6BE07] text-[#114E0E] shadow-[6px_6px_0_#114E0E] -translate-y-1"
                    : "bg-white text-[#114E0E] shadow-[0_14px_26px_-18px_rgba(17,78,14,0.45)]"
                }`}
              >
                <div
                  className="text-[34px] leading-none font-normal"
                  style={{ fontFamily: "var(--font-judul)" }}
                >
                  {tier.code}
                </div>
                <div className="mt-1 text-[14px] font-extrabold">{tier.label}</div>
                <div className="mt-1 text-[12.5px] font-semibold opacity-85">{tier.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perjalanan / Timeline */}
      <section id="perjalanan" className="gz-sek gz-krem">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="gz-h">JEJAK PERJALANAN</h2>
          <p className="gz-sub mb-10">
            Dari tonggak sejarah di Surakarta hingga transformasi digital ekosistem bidang.
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {profile.milestones.map((ms, idx) => (
              <article
                key={ms.year}
                className={`rounded-[32px_32px_32px_8px] border-2 border-[#114E0E] p-6 ${
                  idx === profile.milestones.length - 1
                    ? "bg-[#114E0E] text-white shadow-[6px_6px_0_#F6BE07]"
                    : "bg-white text-[#114E0E] shadow-[5px_5px_0_#114E0E]"
                }`}
              >
                <span
                  className={`inline-block rounded-full px-3 py-0.5 text-[24px] leading-none ${
                    idx === profile.milestones.length - 1
                      ? "bg-[#F6BE07] text-[#114E0E]"
                      : "bg-[#E4F3CF] text-[#114E0E]"
                  }`}
                  style={{ fontFamily: "var(--font-judul)" }}
                >
                  {ms.year}
                </span>
                <h3
                  className="mt-4 mb-2 text-[28px] leading-tight font-normal"
                  style={{ fontFamily: "var(--font-judul)" }}
                >
                  {ms.title}
                </h3>
                <p className="m-0 text-[14px] leading-relaxed font-medium opacity-90">
                  {ms.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Identitas Warna Klik-Untuk-Salin */}
      <section id="identitas" className="gz-sek">
        <div className="mx-auto max-w-[1280px]">
          <div className="gz-kepala">
            <div>
              <h2 className="gz-h">IDENTITAS VISUAL RESMI</h2>
              <p className="gz-sub">
                Klik salah satu kartu warna untuk langsung menyalin kode HEX resmi ekosistem digital
                PW IPM Jawa Tengah.
              </p>
            </div>
          </div>

          <ColorIdentitySwatches />
        </div>
      </section>

      <DarkCtaBanner />
    </>
  );
}
