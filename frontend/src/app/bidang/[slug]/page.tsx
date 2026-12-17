import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { DepartmentDraftNotice } from "@/components/bidang/DepartmentDraftNotice";
import { AgendaTicketCard } from "@/components/shared/AgendaTicketCard";
import { DarkCtaBanner } from "@/components/shared/DarkCtaBanner";
import { GalleryMosaic } from "@/components/shared/GalleryComponents";
import { InnerHero } from "@/components/shared/InnerHero";
import { KpiSummaryCards } from "@/components/shared/KpiSummaryCards";
import { EditorialList } from "@/components/shared/NewsBento";
import {
  getAgendas,
  getDepartmentBySlug,
  getGalleries,
  getOrganizationProfile,
  getPublications,
  getPublicKpis,
} from "@/lib/repositories/content-repository";
import { getSubsiteLinkContext } from "@/lib/subsite-context";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) return { title: "Bidang Tidak Ditemukan" };
  return {
    title:
      dept.site.status === "active"
        ? `${dept.shortName} — Subwebsite Resmi`
        : `${dept.shortName} — Dalam Persiapan`,
    description: dept.site.heroDescription,
  };
}

export default async function DepartmentHomePage({ params }: PageProps) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) notFound();

  const { basePath, mainSiteHref } = await getSubsiteLinkContext(slug);
  if (dept.site.status !== "active") {
    const profile = getOrganizationProfile();
    return (
      <DepartmentDraftNotice
        dept={dept}
        mainSiteHref={mainSiteHref}
        periodLabel={profile.periodLabel}
      />
    );
  }

  const toHref = (sub: string) => `${basePath}${sub}`;

  const deptPublications = getPublications({ departmentSlug: dept.slug });
  const deptAgendas = getAgendas({ departmentSlug: dept.slug });
  const deptGalleries = getGalleries({ departmentSlug: dept.slug });
  const deptKpis = getPublicKpis(dept.slug);

  return (
    <>
      {/* 1. Subwebsite Hero */}
      <InnerHero
        eyebrow={`${dept.emoji} SUBWEBSITE RESMI • ${dept.site.subdomain}`}
        titleLine1={dept.site.heroTitleLine1}
        titleLine2={dept.site.heroTitleLine2}
        description={dept.site.heroDescription}
        primaryCta={{ label: "Program Kerja", href: toHref("/program") }}
        secondaryCta={{ label: "Struktur Pengurus", href: toHref("/struktur") }}
        chips={dept.site.focusAreas}
        topSticker={dept.code}
        bottomSticker="AKTIF"
        rightWidget={
          <div className="rounded-[24px] bg-gradient-to-br from-brand-ink to-brand-dark p-5 text-white">
            <div className="text-[12px] font-extrabold tracking-wide text-brand-accent uppercase">
              {dept.emoji} {dept.site.tagline}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-2xl bg-white/12 p-3">
                <div
                  className="text-[38px] leading-none text-brand-accent"
                  style={{ fontFamily: "var(--font-judul)" }}
                >
                  {dept.programs.length}
                </div>
                <div className="text-[11.5px] font-bold text-brand-tint">Program Kerja</div>
              </div>
              <div className="rounded-2xl bg-white/12 p-3">
                <div
                  className="text-[38px] leading-none text-white"
                  style={{ fontFamily: "var(--font-judul)" }}
                >
                  {dept.members.length}
                </div>
                <div className="text-[11.5px] font-bold text-brand-tint">Pengurus Aktif</div>
              </div>
              <div className="rounded-2xl bg-white/12 p-3">
                <div
                  className="text-[38px] leading-none text-white"
                  style={{ fontFamily: "var(--font-judul)" }}
                >
                  {deptPublications.length}
                </div>
                <div className="text-[11.5px] font-bold text-brand-tint">Publikasi</div>
              </div>
              <div className="rounded-2xl bg-white/12 p-3">
                <div
                  className="text-[38px] leading-none text-brand-accent"
                  style={{ fontFamily: "var(--font-judul)" }}
                >
                  {deptKpis[0]?.percentage ?? 0}%
                </div>
                <div className="text-[11.5px] font-bold text-brand-tint">KPI Publik</div>
              </div>
            </div>
          </div>
        }
      />

      {/* 2. Program Kerja Unggulan Bidang (Cream Band) */}
      <section className="gz-sek gz-krem">
        <div className="mx-auto max-w-[1280px]">
          <div className="gz-kepala">
            <div>
              <h2 className="gz-h">PROGRAM KERJA {dept.shortName.toUpperCase()}</h2>
              <p className="gz-sub">
                Daftar inisiatif strategis dan program unggulan yang sedang dijalankan oleh{" "}
                {dept.name}.
              </p>
            </div>
            <Link href={toHref("/program")} className="gz-tbl kuning kecil">
              Semua Program →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {dept.programs.map((prog, idx) => (
              <article
                key={prog.id}
                className={`gz-pil flex flex-col justify-between ${
                  idx === 0
                    ? "bg-brand-ink text-white"
                    : idx === 1
                      ? "bg-brand-accent text-brand-ink"
                      : "bg-white text-brand-ink"
                }`}
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    {prog.flagship && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                          idx === 0 ? "bg-brand-accent text-brand-ink" : "bg-brand-ink text-white"
                        }`}
                      >
                        ★ Unggulan
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                        idx === 0 ? "bg-white/15 text-brand-tint" : "bg-brand-tint text-brand-ink"
                      }`}
                    >
                      {prog.status}
                    </span>
                  </div>
                  <h3
                    className={`m-0 text-[30px] leading-[1.04] font-normal ${
                      idx === 0 ? "text-brand-accent" : "text-brand-ink"
                    }`}
                    style={{ fontFamily: "var(--font-judul)" }}
                  >
                    {prog.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed font-medium opacity-90">
                    {prog.summary}
                  </p>
                </div>

                <div className="mt-4 border-t border-current/20 pt-3 text-[12.5px] font-bold">
                  <div>📅 {prog.timeline}</div>
                  <div>🎯 {prog.targetAudience}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Publikasi Terbaru Bidang */}
      <section className="gz-sek">
        <div className="mx-auto max-w-[1280px]">
          <div className="gz-kepala">
            <div>
              <h2 className="gz-h">PUBLIKASI {dept.shortName.toUpperCase()}</h2>
              <p className="gz-sub">Berita, catatan kegiatan, dan tulisan resmi dari {dept.name}.</p>
            </div>
            <Link href={toHref("/media")} className="gz-tbl kuning kecil">
              Semua Publikasi →
            </Link>
          </div>
          <EditorialList publications={deptPublications} />
        </div>
      </section>

      {/* 4. Agenda & KPI Bidang */}
      <section className="gz-sek gz-krem">
        <div className="mx-auto max-w-[1280px]">
          <div className="gz-kepala">
            <div>
              <h2 className="gz-h">KPI & AGENDA {dept.shortName.toUpperCase()}</h2>
              <p className="gz-sub">
                Capaian indikator kinerja publik terverifikasi dan jadwal agenda terdekat bidang.
              </p>
            </div>
            <Link href={toHref("/kpi")} className="gz-tbl kecil">
              Detail KPI Bidang →
            </Link>
          </div>

          <KpiSummaryCards kpis={deptKpis} />

          {deptAgendas.length > 0 && (
            <div className="mt-10 flex max-w-[1020px] flex-col gap-5">
              {deptAgendas.map((agenda) => (
                <AgendaTicketCard key={agenda.id} agenda={agenda} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Galeri Bidang */}
      {deptGalleries.length > 0 && (
        <section className="gz-sek">
          <div className="mx-auto max-w-[1280px]">
            <div className="gz-kepala">
              <div>
                <h2 className="gz-h">DOKUMENTASI {dept.shortName.toUpperCase()}</h2>
              </div>
              <Link href={toHref("/galeri")} className="gz-tbl kuning kecil">
                Lihat Galeri →
              </Link>
            </div>
            <GalleryMosaic items={deptGalleries} />
          </div>
        </section>
      )}

      <DarkCtaBanner
        title={`KOLABORASI BERSAMA ${dept.shortName.toUpperCase()}!`}
        description={`Ingin mengundang fasilitator, mengajukan kolaborasi program, atau terhubung dengan pengurus ${dept.name}? Hubungi kami sekarang.`}
        primaryHref="/kontak"
        primaryLabel="Hubungi Bidang"
        secondaryHref={toHref("/struktur")}
        secondaryLabel="Lihat Pengurus"
      />
    </>
  );
}
