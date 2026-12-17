"use client";

import Link from "next/link";
import React, { useState } from "react";
import { BrandEmblem } from "@/components/shared/BrandEmblem";
import type { Department, OrganizationProfile } from "@/types/domain";

interface FooterProps {
  profile: OrganizationProfile;
  departments: Department[];
}

const CADRES = [
  { id: 1, emoji: "🌸", role: "Ipmawati", hijab: true, shirt: "#F5B700", skin: "#F3C7A4" },
  { id: 2, emoji: "😆", role: "Kader TI", hijab: false, shirt: "#F5B700", skin: "#E7B48E" },
  { id: 3, emoji: "👑", role: "Pelajar", hijab: true, shirt: "#F5B700", skin: "#F1C39E" },
  { id: 4, emoji: "🥰", role: "Fasilitator", hijab: false, shirt: "#F5B700", skin: "#E2AD86" },
  { id: 5, emoji: "🌷", role: "Literasi", hijab: true, shirt: "#F5B700", skin: "#F3C7A4" },
];

export function Footer({ profile, departments }: FooterProps) {
  const [jumpingId, setJumpingId] = useState<number | null>(null);
  const [bursts, setBursts] = useState<{ key: number; cadreId: number; symbol: string; dx: number }[]>([]);

  const triggerCadreJump = (cadreId: number) => {
    setJumpingId(cadreId);
    const now = Date.now();
    const newBursts = ["🧡", "⭐", "✨", "💛", "🔥"].map((symbol, idx) => ({
      key: now + idx,
      cadreId,
      symbol,
      dx: (idx - 2) * 20,
    }));
    setBursts((prev) => [...prev, ...newBursts]);

    window.setTimeout(() => {
      setJumpingId((curr) => (curr === cadreId ? null : curr));
    }, 600);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => !newBursts.some((nb) => nb.key === b.key)));
    }, 950);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeDepts = departments.filter((d) => d.site.status === "active");

  return (
    <footer id="footer-ipm" className="relative mt-16 overflow-x-clip">
      {/* TOP STAGE: Rotating Sun + 5 Click-to-Jump Cadres + 3 Layered Animated Green Waves */}
      <div className="relative mx-auto h-[230px] max-w-[1440px] overflow-hidden pt-8 sm:h-[260px]">
        {/* Rotating Yellow Sun */}
        <div
          className="animate-spin-slow pointer-events-none absolute top-4 left-1/2 -ml-[74px] opacity-90"
          aria-hidden="true"
        >
          <svg width="148" height="148" viewBox="0 0 148 148" fill="none">
            <circle cx="74" cy="74" r="38" fill="var(--brand-accent)" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <rect
                key={deg}
                x="70"
                y="6"
                width="8"
                height="24"
                rx="4"
                fill="var(--brand-accent)"
                transform={`rotate(${deg} 74 74)`}
              />
            ))}
          </svg>
        </div>

        {/* Floating Sky Emojis */}
        <span className="animate-bob pointer-events-none absolute top-6 left-[12%] text-xl" aria-hidden="true">✨</span>
        <span className="animate-bob pointer-events-none absolute top-10 left-[28%] text-lg [animation-delay:0.5s]" aria-hidden="true">⭐</span>
        <span className="animate-bob pointer-events-none absolute top-5 right-[27%] text-lg [animation-delay:1s]" aria-hidden="true">🍀</span>
        <span className="animate-bob pointer-events-none absolute top-9 right-[12%] text-xl [animation-delay:1.4s]" aria-hidden="true">🎈</span>

        {/* 5 Interactive Click-to-Jump Student Cadres */}
        <div className="relative z-10 mx-auto flex h-full max-w-[820px] items-end justify-center gap-2 px-4 pb-10 sm:gap-6">
          {CADRES.map((cadre, idx) => {
            const isJumping = jumpingId === cadre.id;
            const myBursts = bursts.filter((b) => b.cadreId === cadre.id);
            return (
              <button
                key={cadre.id}
                type="button"
                onClick={() => triggerCadreJump(cadre.id)}
                title={`Klik kader ${cadre.role} untuk melompat!`}
                className={`group relative flex flex-col items-center bg-transparent p-0 border-0 focus-visible:outline-2 ${
                  isJumping ? "cadre-jumping" : ""
                }`}
              >
                {/* Burst Emojis on Click */}
                {myBursts.map((b) => (
                  <span
                    key={b.key}
                    className="pointer-events-none absolute -top-6 text-lg transition-all duration-700"
                    style={{
                      transform: `translate(${b.dx}px, -42px) scale(1.25)`,
                      opacity: 0.9,
                    }}
                  >
                    {b.symbol}
                  </span>
                ))}

                {/* Comic Speech-Bubble Emoji Above Head */}
                <span
                  className="animate-bob mb-2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-brand-ink bg-white text-base shadow-[3px_3px_0_var(--brand-ink)] transition-transform group-hover:scale-110 sm:h-10 sm:w-10"
                  style={{ animationDelay: `${idx * 0.35}s` }}
                >
                  {cadre.emoji}
                </span>

                {/* Crisp Stylized IPM Student Cadre Avatar in Yellow Jas */}
                <svg
                  width="86"
                  height="112"
                  viewBox="0 0 86 112"
                  fill="none"
                  className="w-[62px] sm:w-[86px] drop-shadow-[0_6px_0_rgba(46,20,11,0.22)]"
                  aria-hidden="true"
                >
                  {/* Yellow IPM Jas Torso */}
                  <path
                    d="M14 112C14 82 24 72 43 72C62 72 72 82 72 112H14Z"
                    fill={cadre.shirt}
                    stroke="var(--brand-ink)"
                    strokeWidth="3"
                  />
                  {/* White inner collar */}
                  <path d="M35 72L43 88L51 72H35Z" fill="#FFFFFF" stroke="var(--brand-ink)" strokeWidth="2.2" />
                  {/* IPM Badge */}
                  <circle cx="56" cy="91" r="4" fill="var(--brand-primary)" stroke="var(--brand-ink)" strokeWidth="1.8" />

                  {cadre.hijab ? (
                    <>
                      {/* Cream Hijab */}
                      <path
                        d="M21 50C21 31 30 22 43 22C56 22 65 31 65 50L67 78C58 84 28 84 19 78L21 50Z"
                        fill="#FFF8E1"
                        stroke="var(--brand-ink)"
                        strokeWidth="3"
                      />
                      <circle cx="43" cy="48" r="15" fill={cadre.skin} stroke="var(--brand-ink)" strokeWidth="2.5" />
                    </>
                  ) : (
                    <>
                      {/* Face + Neat Black Peci */}
                      <circle cx="43" cy="50" r="16" fill={cadre.skin} stroke="var(--brand-ink)" strokeWidth="2.8" />
                      <path
                        d="M26 39C27 28 34 24 43 24C52 24 59 28 60 39H26Z"
                        fill="var(--brand-ink)"
                        stroke="var(--brand-ink)"
                        strokeWidth="2.5"
                      />
                    </>
                  )}

                  {/* Cheerful Face */}
                  <circle cx="37.5" cy="48" r="2.2" fill="var(--brand-ink)" />
                  <circle cx="48.5" cy="48" r="2.2" fill="var(--brand-ink)" />
                  <path
                    d="M38 55C40.5 58 45.5 58 48 55"
                    stroke="var(--brand-ink)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            );
          })}
        </div>

        {/* 3 Layered Animated Horizontal Wave Hills (Sogan Bata Surakarta Palette) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[76px] overflow-hidden" aria-hidden="true">
          {/* Far Warm Terracotta Tint Wave */}
          <svg
            className="animate-wave-1 absolute bottom-5 left-0 h-[56px] w-[200%]"
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
          >
            <path
              d="M0,36 C180,0 360,72 540,36 C720,0 900,72 1080,36 C1260,0 1350,54 1440,36 L1440,80 L0,80 Z"
              fill="var(--brand-border)"
            />
          </svg>
          {/* Mid Vibrant Sogan Bata Wave */}
          <svg
            className="animate-wave-2 absolute bottom-2 left-0 h-[52px] w-[200%]"
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
          >
            <path
              d="M0,40 C240,76 480,4 720,40 C960,76 1200,4 1440,40 L1440,80 L0,80 Z"
              fill="var(--brand-primary)"
            />
          </svg>
          {/* Front Deep Espresso Sogan Wave Joining Footer Body */}
          <svg
            className="animate-wave-3 absolute -bottom-1 left-0 h-[44px] w-[200%]"
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
          >
            <path
              d="M0,32 C180,68 360,8 540,38 C720,68 900,8 1080,38 C1260,68 1350,20 1440,32 L1440,80 L0,80 Z"
              fill="var(--brand-ink)"
            />
          </svg>
        </div>
      </div>

      {/* MAIN DEEP ESPRESSO SOGAN DOT-MATRIX BODY */}
      <div className="g-badan">
        <div className="relative z-10 mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(280px,1fr)_minmax(0,2fr)] lg:gap-14">
            {/* Left Brand Column */}
            <div className="relative">
              <div
                className="pointer-events-none absolute -top-10 -left-10 h-44 w-44 rounded-full bg-brand-primary/25 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative flex items-center gap-4">
                <BrandEmblem size={68} />
                <div>
                  <h2
                    className="m-0 text-[38px] leading-none tracking-[0.02em] text-white"
                    style={{ fontFamily: "var(--font-judul)" }}
                  >
                    PW IPM JAWA TENGAH <span className="text-brand-accent">✦</span>
                  </h2>
                  <p className="mt-1 text-[13px] font-bold tracking-[0.04em] text-brand-tint uppercase">
                    {profile.periodLabel}
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-[380px] text-[14.5px] leading-relaxed font-medium text-white/85">
                Ekosistem digital resmi Pimpinan Wilayah Ikatan Pelajar Muhammadiyah Provinsi Jawa
                Tengah — pusat informasi, subwebsite bidang, literasi, agenda, dan transparansi KPI.
              </p>

              {/* Liquid-Glass Hashtag Pill */}
              <div className="mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-bold text-brand-accent g-glass">
                <span>⚡</span>
                <span>#PelajarBerkemajuanJateng</span>
              </div>

              {/* Liquid-Glass Social Icons */}
              <div className="mt-5 flex items-center gap-2.5">
                {[
                  { name: "Instagram", href: profile.contact.socials.instagram, icon: "IG" },
                  { name: "YouTube", href: profile.contact.socials.youtube, icon: "YT" },
                  { name: "X", href: profile.contact.socials.x, icon: "X" },
                  { name: "TikTok", href: profile.contact.socials.tiktok, icon: "TT" },
                ].map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="g-glass flex h-11 w-11 items-center justify-center rounded-full text-[12px] font-extrabold text-white transition hover:-translate-y-1 hover:bg-brand-accent hover:text-brand-ink"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Right 4-Column Metallic-Gold Navigation Grid */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div>
                <h2 className="g-kolom-h">HALAMAN</h2>
                <Link href="/" className="g-link"><span>Beranda</span><span>→</span></Link>
                <Link href="/agenda" className="g-link"><span>Agenda</span><span>→</span></Link>
                <Link href="/galeri" className="g-link"><span>Galeri</span><span>→</span></Link>
                <Link href="/pustaka" className="g-link"><span>Pustaka</span><span>→</span></Link>
                <Link href="/kpi" className="g-link"><span>KPI Publik</span><span>→</span></Link>
              </div>

              <div>
                <h2 className="g-kolom-h">PROFIL</h2>
                <Link href="/profil" className="g-link"><span>Tentang PW</span><span>→</span></Link>
                <Link href="/profil#visi-misi" className="g-link"><span>Visi & Misi</span><span>→</span></Link>
                <Link href="/struktur" className="g-link"><span>Struktur PW</span><span>→</span></Link>
                <Link href="/profil#identitas" className="g-link"><span>Identitas</span><span>→</span></Link>
                <Link href="/kontak" className="g-link"><span>Kontak</span><span>→</span></Link>
              </div>

              <div>
                <h2 className="g-kolom-h">MEDIA</h2>
                <Link href="/media" className="g-link"><span>Semua Publikasi</span><span>→</span></Link>
                <Link href="/media?type=berita" className="g-link"><span>Berita</span><span>→</span></Link>
                <Link href="/media?type=artikel" className="g-link"><span>Artikel</span><span>→</span></Link>
                <Link href="/media?type=opini" className="g-link"><span>Opini Pelajar</span><span>→</span></Link>
              </div>

              <div>
                <h2 className="g-kolom-h">BIDANG</h2>
                {activeDepts.map((dept) => (
                  <Link key={dept.id} href={`/bidang/${dept.slug}`} className="g-link">
                    <span>{dept.shortName}</span>
                    <span>→</span>
                  </Link>
                ))}
                <Link href="/struktur#bidang" className="g-link">
                  <span>Semua Bidang</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Dashed Bottom Bar + Yellow Neo-Brutalist Back-to-Top */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t-[3px] border-dashed border-white/25 pt-6">
            <p className="m-0 text-[13.5px] font-semibold text-white/80">
              © {new Date().getFullYear()} PW IPM Jawa Tengah. Hak cipta dilindungi.
            </p>
            <p className="m-0 text-[13px] font-semibold text-brand-tint">
              Ekosistem Shared Platform • Dikembangkan oleh Tim Digital PW IPM Jateng
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="g-top-btn"
              aria-label="Kembali ke atas halaman"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 19V5M5 12L12 5L19 12"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
