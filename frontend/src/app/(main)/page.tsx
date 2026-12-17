import Link from "next/link";
import React from "react";
import { DualMarquee } from "@/components/home/DualMarquee";
import { HeroPhoneMockup } from "@/components/home/HeroPhoneMockup";
import { LeaderTradingCard } from "@/components/home/LeaderTradingCard";
import { AgendaTicketCard } from "@/components/shared/AgendaTicketCard";
import { BrandEmblem } from "@/components/shared/BrandEmblem";
import { DarkCtaBanner } from "@/components/shared/DarkCtaBanner";
import { GalleryMosaic } from "@/components/shared/GalleryComponents";
import { KpiSummaryCards } from "@/components/shared/KpiSummaryCards";
import { EditorialList, NewsBento } from "@/components/shared/NewsBento";
import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from "@/lib/data/seed-data";
import {
  getAgendas,
  getGalleries,
  getOrganizationProfile,
  getPublications,
  getPublicKpis,
} from "@/lib/repositories/content-repository";

export default function HomePage() {
  const profile = getOrganizationProfile();
  const beritaList = getPublications({ type: "berita" });
  const tulisanList = getPublications().filter((p) => p.type !== "berita");
  const upcomingAgendas = getAgendas().filter((a) => a.timing === "upcoming").slice(0, 3);
  const galleries = getGalleries();
  const publicKpis = getPublicKpis();

  return (
    <>
      {/* 1. HERO SECTION (1:1 ipmlamongan.my.id 2-Column Neo-Brutalist Grid) */}
      <header className="relative overflow-x-clip px-[var(--sisi)] pt-8 pb-16 lg:pt-12 lg:pb-24">
        <div className="gz-blob a" aria-hidden="true" />
        <div className="gz-blob b" aria-hidden="true" />

        <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          {/* Left Hero Copy */}
          <div>
            <span className="gz-label">PW IPM JAWA TENGAH • {profile.periodLabel}</span>

            <h1 className="gz-judul">
              <span className="baris-1">
                <span>{profile.heroTitleLine1}</span>
                <BrandEmblem size={96} className="inline-block h-[0.76em] w-[0.76em] shrink-0" />
              </span>
              <span className="baris-2">{profile.heroTitleLine2}</span>
            </h1>

            <p className="mt-5 max-w-[540px] text-[16px] leading-[1.65] font-semibold text-brand-ink">
              {profile.heroDescription}
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link href="/profil" className="gz-tbl w-full sm:w-auto">
                Kenalan Dulu
              </Link>
              <Link href="/bidang/ti" className="gz-tbl putih w-full sm:w-auto">
                Jelajahi Bidang
              </Link>
            </div>

            <ul className="mt-7 flex flex-wrap gap-2.5 list-none p-0">
              {profile.heroChips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border-2 border-brand-border bg-white/85 px-4 py-1.5 text-[13px] font-bold text-brand-ink"
                >
                  {chip}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Interactive Tilted iPhone Mockup */}
          <HeroPhoneMockup />
        </div>
      </header>

      {/* 2. DUAL COUNTER-SCROLLING NEO-BRUTALIST STICKER MARQUEE */}
      <DualMarquee row1={MARQUEE_ROW_1} row2={MARQUEE_ROW_2} />

      {/* 3. SAMBUTAN KETUA UMUM (3D Trading Card + Tilted Dark Green Quote + 3 Value Cards) */}
      <section id="sambutan" className="gz-sek">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(280px,400px)_1fr] lg:gap-16">
          <LeaderTradingCard
            name={profile.chairman.name}
            position={profile.chairman.position}
            period={profile.chairman.period}
            photoUrl={profile.chairman.photoUrl}
            stickerText="ERA BARU"
            hashtag="#PelajarJateng"
          />

          <div>
            <h2 className="gz-h">PESAN DARI KETUM</h2>
            <p className="mt-5 text-[clamp(17px,1.7vw,20px)] leading-relaxed font-semibold text-brand-ink">
              {profile.chairman.greetingLead}
            </p>

            {/* Dark Green Tilted Quote Card */}
            <blockquote className="gz-kutip mx-0 my-6">
              <span
                className="pointer-events-none mb-2 block text-[46px] leading-none text-brand-accent"
                style={{ fontFamily: "var(--font-judul)" }}
                aria-hidden="true"
              >
                “
              </span>
              <p className="m-0 text-[clamp(19px,2.1vw,26px)] leading-[1.45] font-bold text-white">
                {profile.chairman.quoteBeforeMark}
                <mark>{profile.chairman.quoteMarks[0]}</mark>,{" "}
                <mark>{profile.chairman.quoteMarks[1]}</mark>, dan{" "}
                <mark>{profile.chairman.quoteMarks[2]}</mark>
                {profile.chairman.quoteAfterMark}
              </p>
            </blockquote>

            {/* 3 Asymmetric Neo-Brutalist Value Mini-Cards */}
            <ul className="my-6 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-3">
              {profile.chairman.values.map((val) => {
                const bg =
                  val.variant === "green"
                    ? "bg-brand-primary text-white"
                    : val.variant === "yellow"
                      ? "bg-brand-accent text-brand-ink"
                      : "bg-white text-brand-ink";
                return (
                  <li
                    key={val.title}
                    className={`rounded-[26px_26px_26px_8px] border-2 border-brand-ink p-4 shadow-[0_5px_0_var(--brand-ink)] ${bg}`}
                  >
                    <span className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-full border border-brand-ink/20 bg-brand-highlight text-[20px]">
                      {val.emoji}
                    </span>
                    <div className="text-[15.5px] font-extrabold">{val.title}</div>
                    <p className="mt-1 mb-0 text-[12.5px] leading-snug font-semibold opacity-90">
                      {val.subtitle}
                    </p>
                  </li>
                );
              })}
            </ul>

            <p className="border-l-[5px] border-brand-accent pl-4 text-[15px] leading-relaxed font-semibold text-brand-ink/90">
              {profile.chairman.closing}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[13px] font-bold text-brand-aa">Salam hangat,</div>
                <div
                  className="text-[32px] leading-none text-brand-ink"
                  style={{ fontFamily: "var(--font-judul)" }}
                >
                  {profile.chairman.name}
                </div>
              </div>
              <Link href="/struktur" className="gz-tbl kecil">
                Kenalan sama pengurus →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ARAH GERAK / 4 PILAR GERAKAN (Cream Rounded Band 72px) */}
      <section id="arah-gerak" className="gz-sek gz-krem">
        <div className="mx-auto max-w-[1280px]">
          <div className="gz-kepala">
            <div>
              <h2 className="gz-h">4 PILAR ARAH GERAK</h2>
              <p className="gz-sub">
                Kompas kolaborasi PW IPM Jawa Tengah bersama seluruh bidang dan 35 Pimpinan Daerah.
              </p>
            </div>
            <Link href="/profil" className="gz-tbl kuning kecil">
              Baca selengkapnya →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {profile.pillars.map((pillar) => {
              const cardTheme =
                pillar.theme === "dark"
                  ? "bg-brand-ink text-white"
                  : pillar.theme === "yellow"
                    ? "bg-brand-accent text-brand-ink"
                    : "bg-white text-brand-ink";
              const numTheme =
                pillar.theme === "dark"
                  ? "bg-brand-accent text-brand-ink"
                  : pillar.theme === "yellow"
                    ? "bg-white text-brand-ink"
                    : "bg-brand-tint text-brand-ink";

              return (
                <article key={pillar.number} className={`gz-pil ${cardTheme}`}>
                  <span
                    className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand-ink text-[24px] leading-none ${numTheme}`}
                    style={{ fontFamily: "var(--font-judul)" }}
                  >
                    {pillar.number}
                  </span>
                  <h3
                    className={`m-0 text-[30px] leading-[1.04] font-normal ${
                      pillar.theme === "dark" ? "text-brand-accent" : "text-brand-ink"
                    }`}
                    style={{ fontFamily: "var(--font-judul)" }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="mt-3 mb-0 text-[14.5px] leading-relaxed font-medium opacity-90">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. PUBLIKASI TERBARU — ASYMMETRIC 1+2 BENTO GRID */}
      <section id="berita" className="gz-sek">
        <div className="mx-auto max-w-[1280px]">
          <div className="gz-kepala">
            <div>
              <h2 className="gz-h">LAGI RAME NIH</h2>
              <p className="gz-sub">
                Publikasi terbaru dari PW IPM Jawa Tengah dan seluruh bidang — terverifikasi dan
                bisa dicari secara global.
              </p>
            </div>
            <Link href="/media" className="gz-tbl kuning kecil">
              Baca semua →
            </Link>
          </div>

          <NewsBento publications={beritaList} />
        </div>
      </section>

      {/* 6. AGENDA TERDEKAT — PERFORATED TICKET STUBS */}
      <section id="agenda" className="gz-sek pt-6">
        <div className="mx-auto max-w-[1280px]">
          <div className="gz-kepala">
            <div>
              <h2 className="gz-h">AGENDA TERDEKAT</h2>
              <p className="gz-sub">
                Seluruh agenda PW dan bidang dalam satu kalender agregat. Catat tanggalnya, ajak
                teman rantingmu!
              </p>
            </div>
            <Link href="/agenda" className="gz-tbl kuning kecil">
              Semua agenda →
            </Link>
          </div>

          <div className="flex max-w-[1020px] flex-col gap-5">
            {upcomingAgendas.map((agenda) => (
              <AgendaTicketCard key={agenda.id} agenda={agenda} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. KPI ORGANISASI PUBLIK (UI/UX Spec 5.1 & BR-12) */}
      <section id="kpi" className="gz-sek gz-krem">
        <div className="mx-auto max-w-[1280px]">
          <div className="gz-kepala">
            <div>
              <h2 className="gz-h">KPI ORGANISASI PUBLIK</h2>
              <p className="gz-sub">
                Transparansi capaian organisasi & bidang yang telah lolos verifikasi Super Admin
                dan disetujui tampil publik (dokumen bukti internal tetap terjaga privat).
              </p>
            </div>
            <Link href="/kpi" className="gz-tbl kecil">
              Buka Dasbor KPI →
            </Link>
          </div>

          <KpiSummaryCards kpis={publicKpis} compact />
        </div>
      </section>

      {/* 8. TULISAN PELAJAR EDITORIAL LIST */}
      <section id="artikel" className="gz-sek">
        <div className="mx-auto max-w-[1280px]">
          <div className="gz-kepala">
            <div>
              <h2 className="gz-h">TULISAN PELAJAR JATENG</h2>
              <p className="gz-sub">
                Artikel literasi, refleksi gerakan, dan opini kritis dari kader pelajar Muhammadiyah
                lintas bidang.
              </p>
            </div>
            <Link href="/media?type=artikel" className="gz-tbl kuning kecil">
              Baca semua →
            </Link>
          </div>

          <EditorialList publications={tulisanList} />
        </div>
      </section>

      {/* 9. GALERI MOMEN SERU — 4-COLUMN PHOTO MOSAIC */}
      <section id="galeri" className="gz-sek gz-krem">
        <div className="mx-auto max-w-[1280px]">
          <div className="gz-kepala">
            <div>
              <h2 className="gz-h">MOMEN SERU</h2>
              <p className="gz-sub">
                Dokumentasi visual pergerakan kader PW IPM Jawa Tengah dan seluruh bidang.
              </p>
            </div>
            <Link href="/galeri" className="gz-tbl kuning kecil">
              Lihat semua →
            </Link>
          </div>

          <GalleryMosaic items={galleries} />
        </div>
      </section>

      {/* 10. DARK GREEN CTA & MARQUEE BANNER */}
      <DarkCtaBanner />
    </>
  );
}
