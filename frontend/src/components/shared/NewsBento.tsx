import Link from "next/link";
import React from "react";
import type { Publication } from "@/types/domain";

export function NewsBento({ publications }: { publications: Publication[] }) {
  if (publications.length === 0) {
    return (
      <div className="gz-card-speech p-10 text-center">
        <p className="text-[16px] font-bold text-brand-ink">Belum ada publikasi yang diterbitkan.</p>
      </div>
    );
  }

  const [featured, ...rest] = publications.slice(0, 3);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_1fr] lg:grid-rows-2">
      {/* Left Featured Card spanning 2 rows */}
      <Link
        href={`/media/${featured.slug}`}
        className="gz-kartu group relative flex min-h-[420px] flex-col justify-end p-7 text-white lg:row-span-2 lg:min-h-[530px] lg:p-9"
      >
        <img
          src={featured.featuredImage}
          alt={featured.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="gz-kartu-scrim absolute inset-0" />

        <div className="relative z-10">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-white px-3 py-1 text-[12px] font-extrabold text-brand-ink">
              🔥 Lagi rame
            </span>
            <span className="rounded-full bg-brand-accent px-3 py-1 text-[12px] font-extrabold text-brand-ink">
              {featured.category}
            </span>
            <span className="rounded-full border border-white/30 bg-brand-ink/80 px-3 py-1 text-[12px] font-bold text-brand-tint">
              {featured.departmentName}
            </span>
          </div>

          <div className="text-[13px] font-bold text-brand-accent">
            {featured.publishedLabel} • {featured.readTimeMinutes} menit baca
          </div>

          <h3
            className="mt-2 mb-3 text-[clamp(30px,4vw,52px)] leading-[1.02] font-normal text-white group-hover:text-brand-highlight"
            style={{ fontFamily: "var(--font-judul)" }}
          >
            {featured.title}
          </h3>

          <p className="m-0 line-clamp-3 max-w-[560px] text-[15px] leading-relaxed font-medium text-white/90">
            {featured.excerpt}
          </p>
        </div>
      </Link>

      {/* Right 2 Stacked Cards */}
      {rest.map((item) => (
        <Link
          key={item.id}
          href={`/media/${item.slug}`}
          className="gz-kartu group relative flex min-h-[255px] flex-col justify-end p-6 text-white"
        >
          <img
            src={item.featuredImage}
            alt={item.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="gz-kartu-scrim absolute inset-0" />

          <div className="relative z-10">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-brand-accent px-2.5 py-0.5 text-[11.5px] font-extrabold text-brand-ink">
                {item.category}
              </span>
              <span className="rounded-full border border-white/25 bg-brand-ink/80 px-2.5 py-0.5 text-[11.5px] font-bold text-brand-tint">
                {item.departmentName}
              </span>
            </div>
            <div className="text-[12.5px] font-bold text-brand-accent">{item.publishedLabel}</div>
            <h3
              className="mt-1 mb-0 text-[clamp(24px,2.8vw,34px)] leading-[1.04] font-normal text-white group-hover:text-brand-highlight"
              style={{ fontFamily: "var(--font-judul)" }}
            >
              {item.title}
            </h3>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function EditorialList({ publications }: { publications: Publication[] }) {
  if (publications.length === 0) {
    return (
      <div className="gz-card-speech max-w-[980px] p-8 text-center">
        <p className="m-0 font-bold text-brand-ink">Belum ada tulisan pelajar yang tersedia.</p>
      </div>
    );
  }

  return (
    <div className="flex max-w-[980px] flex-col gap-4">
      {publications.map((item) => (
        <Link
          key={item.id}
          href={`/media/${item.slug}`}
          className="gz-baris-a grid grid-cols-1 items-center gap-5 sm:grid-cols-[1fr_170px]"
        >
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2 text-[12.5px] font-bold">
              <span className="rounded-full bg-brand-tint px-3 py-0.5 text-brand-ink">
                {item.category}
              </span>
              <span className="rounded-full bg-brand-highlight px-3 py-0.5 text-brand-ink">
                {item.departmentName}
              </span>
              <span className="text-brand-aa">{item.publishedLabel}</span>
            </div>
            <h3
              className="m-0 text-[clamp(24px,3vw,34px)] leading-[1.04] font-normal text-brand-ink"
              style={{ fontFamily: "var(--font-judul)" }}
            >
              {item.title}
            </h3>
            <p className="mt-2 mb-0 line-clamp-2 text-[14.5px] font-medium text-brand-ink/80">
              {item.excerpt}
            </p>
          </div>

          <div className="order-first overflow-hidden rounded-[22px] shadow-[0_0_0_3px_rgba(245,183,0,0.92)] sm:order-last">
            <img
              src={item.featuredImage}
              alt={item.title}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </Link>
      ))}
    </div>
  );
}
