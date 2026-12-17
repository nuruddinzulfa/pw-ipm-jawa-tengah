import Link from "next/link";
import React from "react";

interface DarkCtaBannerProps {
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function DarkCtaBanner({
  title = "YUK GABUNG ATAU KOLAB BARENG!",
  description = "Punya ide program pelajar, kolaborasi lintas sekolah, undangan kegiatan, atau mau kenalan sama bidang-bidang di PW IPM Jawa Tengah? Pintu kami selalu terbuka!",
  primaryHref = "/kontak",
  primaryLabel = "Hubungi Kami",
  secondaryHref = "/agenda",
  secondaryLabel = "Lihat Agenda",
}: DarkCtaBannerProps) {
  const tickerText = "✦ GABUNG ✦ KOLABORASI ✦ BERKARYA ✦ BERGERAK ✦ PELAJAR JATENG ";

  return (
    <section id="kontak" className="gz-kontak">
      {/* Decorative Translucent Corner Circles */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-primary/25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-brand-accent/15"
        aria-hidden="true"
      />

      {/* Top Continuous Yellow Marquee Ticker */}
      <div className="overflow-hidden border-b-2 border-white/15 bg-brand-accent py-2.5 text-brand-ink">
        <div
          className="animate-ticker flex w-max whitespace-nowrap text-[24px] leading-none tracking-[0.04em]"
          style={{ fontFamily: "var(--font-judul)" }}
        >
          <span>{tickerText.repeat(6)}</span>
          <span aria-hidden="true">{tickerText.repeat(6)}</span>
        </div>
      </div>

      {/* 3-Column Dark Banner Body */}
      <div className="relative z-10 grid grid-cols-1 items-center gap-10 p-8 sm:p-12 lg:grid-cols-[1.15fr_0.95fr_0.8fr] lg:gap-12 lg:p-14">
        {/* Left Huge Display CTA */}
        <div>
          <h2
            className="m-0 text-[clamp(44px,6.5vw,92px)] leading-[0.92] font-normal text-brand-accent"
            style={{ fontFamily: "var(--font-judul)" }}
          >
            {title}
          </h2>
          <p className="mt-4 max-w-[460px] text-[15.5px] leading-relaxed font-medium text-white/90">
            {description}
          </p>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <Link href={primaryHref} className="gz-tbl kuning">
              {primaryLabel}
            </Link>
            <Link href={secondaryHref} className="gz-tbl putih">
              {secondaryLabel}
            </Link>
          </div>
        </div>

        {/* Middle 3 Staggered Speech-Bubble Action Cards */}
        <div className="flex flex-col gap-4">
          <Link
            href="/kontak"
            className="self-start rounded-[28px_28px_28px_8px] border-2 border-brand-ink bg-white px-5 py-4 !text-brand-ink shadow-[5px_5px_0_var(--brand-accent)] transition hover:-translate-y-1"
          >
            <div
              className="text-[22px] leading-none text-brand-ink"
              style={{ fontFamily: "var(--font-judul)" }}
            >
              💬 CHAT SEKRETARIAT
            </div>
            <div className="mt-1 text-[13px] font-semibold text-brand-aa">
              Respon cepat jam kerja & kanal resmi PW
            </div>
          </Link>

          <Link
            href="/bidang/ti"
            className="self-end rounded-[28px_28px_8px_28px] border-2 border-brand-ink bg-brand-accent px-5 py-4 !text-brand-ink shadow-[5px_5px_0_var(--brand-ink-deep)] transition hover:-translate-y-1"
          >
            <div
              className="text-[22px] leading-none text-brand-ink"
              style={{ fontFamily: "var(--font-judul)" }}
            >
              🚀 JELAJAHI SUBWEBSITE BIDANG
            </div>
            <div className="mt-1 text-[13px] font-bold text-brand-ink">
              Akses program kerja & publikasi tiap bidang
            </div>
          </Link>

          <Link
            href="/kpi"
            className="self-start rounded-[28px_28px_28px_8px] border-2 border-brand-ink bg-white px-5 py-4 !text-brand-ink shadow-[5px_5px_0_var(--brand-primary)] transition hover:-translate-y-1"
          >
            <div
              className="text-[22px] leading-none text-brand-ink"
              style={{ fontFamily: "var(--font-judul)" }}
            >
              📊 PANTAU KPI PUBLIK
            </div>
            <div className="mt-1 text-[13px] font-semibold text-brand-aa">
              Transparansi capaian terverifikasi PW IPM Jateng
            </div>
          </Link>
        </div>

        {/* Right Waving IPMawan & IPMawati Mascot Pair */}
        <div className="relative mx-auto flex max-w-[270px] flex-col items-center">
          <span className="gz-ping mb-3 -rotate-3 self-end">👋 Halo, sobat Jateng!</span>
          <div className="animate-sway overflow-hidden rounded-[34px] border-[3px] border-brand-accent bg-brand-ink p-1.5 shadow-[8px_8px_0_var(--brand-ink-deep)]">
            <img
              src="/images/mascots-wave.jpg"
              alt="Maskot IPMawan dan IPMawati PW IPM Jawa Tengah melambai"
              className="aspect-square w-full rounded-[28px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
