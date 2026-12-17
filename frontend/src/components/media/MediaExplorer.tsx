"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { useMemo, useState } from "react";
import type { Department, Publication, PublicationType } from "@/types/domain";

interface MediaExplorerProps {
  publications: Publication[];
  departments: Department[];
}

export function MediaExplorer({ publications, departments }: MediaExplorerProps) {
  const searchParams = useSearchParams();
  const initialType = (searchParams.get("type") as PublicationType | "all") || "all";

  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState<PublicationType | "all">(
    ["berita", "artikel", "opini"].includes(initialType) ? initialType : "all"
  );
  const [selectedDept, setSelectedDept] = useState<string>("all");

  const filtered = useMemo(() => {
    return publications.filter((pub) => {
      if (selectedType !== "all" && pub.type !== selectedType) return false;
      if (selectedDept === "pw" && pub.departmentSlug !== null) return false;
      if (selectedDept !== "all" && selectedDept !== "pw" && pub.departmentSlug !== selectedDept) {
        return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase().trim();
        const hay = `${pub.title} ${pub.excerpt} ${pub.departmentName} ${pub.category} ${pub.authorName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [publications, selectedType, selectedDept, query]);

  const [featured, ...gridItems] = filtered;

  return (
    <section className="gz-sek pt-4">
      <div className="mx-auto max-w-[1280px]">
        {/* Sticky Floating Search + Global Cross-Department Filter Bar (BR-15) */}
        <div className="mb-10 rounded-[32px] border-[2.5px] border-brand-ink bg-white p-4 shadow-[6px_6px_0_var(--brand-ink)] sm:p-5">
          <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 flex-wrap items-center gap-2.5">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari berita, artikel, opini lintas bidang..."
                aria-label="Cari publikasi lintas bidang"
                className="min-w-[220px] flex-1 rounded-full border-2 border-brand-ink bg-brand-surface/60 px-5 py-2.5 text-[14.5px] font-semibold text-brand-ink placeholder:text-brand-ink/55"
              />

              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                aria-label="Filter sumber bidang"
                className="rounded-full border-2 border-brand-ink bg-white px-4 py-2.5 text-[13.5px] font-bold text-brand-ink"
              >
                <option value="all">Semua Sumber (PW & Bidang)</option>
                <option value="pw">PW IPM Jawa Tengah</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.slug}>
                    {d.shortName}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { key: "all", label: "Semua" },
                  { key: "berita", label: "Berita" },
                  { key: "artikel", label: "Artikel" },
                  { key: "opini", label: "Opini" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedType(tab.key)}
                  className={`rounded-full border-2 border-brand-ink px-4 py-1.5 text-[13px] font-extrabold transition ${
                    selectedType === tab.key
                      ? "bg-brand-aa text-white shadow-[0_3px_0_var(--brand-ink)]"
                      : "bg-white text-brand-ink hover:bg-brand-tint"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
              <span className="rounded-full bg-brand-accent px-3.5 py-1.5 text-[12.5px] font-extrabold text-brand-ink">
                {filtered.length} hasil
              </span>
            </div>
          </div>
        </div>

        {/* Cream Rounded Band Content Area (1:1 ipmlamongan.my.id /berita) */}
        <div className="rounded-[48px] bg-brand-surface p-5 sm:p-9 lg:rounded-[64px] lg:p-11">
          {filtered.length === 0 ? (
            <div className="rounded-[34px] border-2 border-brand-ink bg-white p-12 text-center">
              <div className="text-4xl">🔎</div>
              <h3
                className="mt-3 mb-1 text-[34px] font-normal text-brand-ink"
                style={{ fontFamily: "var(--font-judul)" }}
              >
                TIDAK ADA PUBLIKASI YANG COCOK
              </h3>
              <p className="mx-auto max-w-[420px] text-[14.5px] font-semibold text-brand-ink/80">
                Coba gunakan kata kunci lain atau ubah filter sumber bidang.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedDept("all");
                  setSelectedType("all");
                }}
                className="gz-tbl kecil mt-4"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <>
              {/* Full-Width Highlight Featured Card */}
              <Link
                href={`/media/${featured.slug}`}
                className="group mb-8 grid grid-cols-1 items-center gap-7 rounded-[40px_40px_40px_12px] border-[2.5px] border-brand-ink bg-brand-highlight p-5 shadow-[8px_8px_0_var(--brand-ink)] transition hover:-translate-y-1 lg:grid-cols-[1.05fr_1fr] lg:p-7"
              >
                <div className="overflow-hidden rounded-[28px] border-2 border-brand-ink">
                  <img
                    src={featured.featuredImage}
                    alt={featured.title}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-brand-ink px-3 py-1 text-[11.5px] font-extrabold text-brand-accent">
                      ⭐ PILIHAN REDAKSI
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-[11.5px] font-extrabold text-brand-ink">
                      {featured.category}
                    </span>
                    <span className="rounded-full bg-brand-tint px-3 py-1 text-[11.5px] font-extrabold text-brand-ink">
                      Sumber: {featured.departmentName}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3 text-[12.5px] font-bold text-brand-aa">
                    <span>📅 {featured.publishedLabel}</span>
                    <span>👁 {featured.views} dibaca</span>
                    <span>⏱ {featured.readTimeMinutes} mnt baca</span>
                  </div>

                  <h2
                    className="mt-2.5 mb-3 text-[clamp(30px,3.6vw,46px)] leading-[1.02] font-normal text-brand-ink group-hover:text-brand-aa"
                    style={{ fontFamily: "var(--font-judul)" }}
                  >
                    {featured.title}
                  </h2>

                  <p className="m-0 text-[15px] leading-relaxed font-semibold text-brand-ink/85">
                    {featured.excerpt}
                  </p>

                  <div className="mt-5 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-brand-ink bg-brand-accent text-[13px] font-extrabold text-brand-ink">
                      {featured.authorName.charAt(0)}
                    </span>
                    <div className="leading-tight">
                      <div className="text-[13.5px] font-extrabold text-brand-ink">
                        {featured.authorName}
                      </div>
                      <div className="text-[12px] font-semibold text-brand-aa">
                        {featured.authorRole}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>

              {/* 3-Column White Vertical Card Grid */}
              {gridItems.length > 0 && (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {gridItems.map((item) => (
                    <Link
                      key={item.id}
                      href={`/media/${item.slug}`}
                      className="group flex flex-col overflow-hidden rounded-[34px_34px_34px_10px] border-2 border-brand-ink bg-white shadow-[5px_5px_0_var(--brand-ink)] transition hover:-translate-y-1.5"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-brand-ink">
                        <img
                          src={item.featuredImage}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 rounded-full border border-brand-ink bg-brand-accent px-2.5 py-0.5 text-[11px] font-extrabold text-brand-ink">
                          {item.category}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[12px] font-bold">
                            <span className="rounded-full bg-brand-tint px-2.5 py-0.5 text-brand-ink">
                              {item.departmentName}
                            </span>
                            <span className="text-brand-aa">{item.publishedLabel}</span>
                          </div>
                          <h3
                            className="m-0 text-[28px] leading-[1.06] font-normal text-brand-ink group-hover:text-brand-aa"
                            style={{ fontFamily: "var(--font-judul)" }}
                          >
                            {item.title}
                          </h3>
                          <p className="mt-2 mb-0 line-clamp-3 text-[13.5px] leading-relaxed font-medium text-brand-ink/80">
                            {item.excerpt}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-dashed border-brand-border pt-3 text-[12px] font-bold text-brand-aa">
                          <span>{item.authorName}</span>
                          <span>{item.readTimeMinutes} mnt →</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
