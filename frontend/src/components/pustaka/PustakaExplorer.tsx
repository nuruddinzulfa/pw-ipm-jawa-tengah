"use client";

import React, { useMemo, useState } from "react";
import type { DigitalLibraryItem } from "@/types/domain";

export function PustakaExplorer({ items }: { items: DigitalLibraryItem[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [previewBook, setPreviewBook] = useState<DigitalLibraryItem | null>(null);

  const categories = useMemo(
    () => ["Semua", ...Array.from(new Set(items.map((i) => i.category)))],
    [items]
  );

  const filtered = useMemo(() => {
    return items.filter((book) => {
      if (selectedCategory !== "Semua" && book.category !== selectedCategory) return false;
      if (query.trim()) {
        const q = query.toLowerCase().trim();
        const hay = `${book.title} ${book.summary} ${book.author} ${book.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, selectedCategory, query]);

  return (
    <section className="gz-sek pt-4">
      <div className="mx-auto max-w-[1280px]">
        {/* Sticky Search & Category Filter Capsule */}
        <div className="mb-10 flex flex-col gap-3 rounded-[32px] border-2 border-brand-ink bg-white p-4 shadow-[5px_5px_0_var(--brand-ink)] md:flex-row md:items-center md:justify-between">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari modul kaderisasi, tanfidz, panduan, atau ebook..."
            aria-label="Cari dokumen pustaka digital"
            className="w-full rounded-full border-2 border-brand-ink bg-brand-surface/70 px-5 py-2 text-[14px] font-semibold text-brand-ink md:max-w-[360px]"
          />

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border-2 border-brand-ink px-3.5 py-1.5 text-[12.5px] font-extrabold transition ${
                  selectedCategory === cat
                    ? "bg-brand-aa text-white"
                    : "bg-white text-brand-ink hover:bg-brand-tint"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Book-Cover Grid (1:1 ipmlamongan.my.id /pustaka) */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((book) => (
            <article key={book.id} className="flex flex-col">
              <div className="gz-buku flex aspect-[3/4] flex-col justify-between p-6 pl-8 text-white">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-brand-accent px-2.5 py-0.5 text-[10.5px] font-extrabold text-brand-ink">
                    {book.category}
                  </span>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-brand-tint">
                    {book.year}
                  </span>
                </div>

                <div>
                  <h3
                    className="m-0 text-[30px] leading-[1.04] font-normal text-white"
                    style={{ fontFamily: "var(--font-judul)" }}
                  >
                    {book.title}
                  </h3>
                  <div className="mt-3 h-1 w-14 rounded-full bg-brand-accent" />
                  <p className="mt-2.5 mb-0 text-[12px] font-semibold text-brand-tint">
                    {book.author}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/20 pt-3 text-[11.5px] font-bold">
                  <span className="rounded-full bg-brand-primary px-2.5 py-0.5 text-white">
                    PDF • {book.fileSize}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewBook(book)}
                    className="rounded-full bg-white/20 px-2.5 py-1 text-[11.5px] font-bold text-white hover:bg-brand-accent hover:text-brand-ink"
                  >
                    Detail ⤢
                  </button>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 px-1">
                <span className="text-[12.5px] font-bold text-brand-aa">
                  {book.pages} halaman • {book.departmentName}
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewBook(book)}
                  className="gz-tbl kuning kecil"
                >
                  ⬇ Unduh PDF
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Preview / Download Modal */}
      {previewBook && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-brand-ink/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={previewBook.title}
          onClick={() => setPreviewBook(null)}
        >
          <div
            className="w-full max-w-[540px] rounded-[34px] border-[3px] border-brand-ink bg-white p-6 shadow-[10px_10px_0_var(--brand-accent)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-full bg-brand-tint px-3 py-1 text-[12px] font-extrabold text-brand-ink">
                📚 {previewBook.category} • {previewBook.year}
              </span>
              <button
                type="button"
                onClick={() => setPreviewBook(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-brand-ink bg-brand-surface font-bold text-brand-ink"
                aria-label="Tutup pratinjau"
              >
                ✕
              </button>
            </div>

            <h3
              className="mt-3 mb-2 text-[34px] leading-none font-normal text-brand-ink"
              style={{ fontFamily: "var(--font-judul)" }}
            >
              {previewBook.title}
            </h3>
            <p className="text-[14.5px] leading-relaxed font-medium text-brand-ink/85">
              {previewBook.summary}
            </p>

            <div className="my-4 grid grid-cols-3 gap-2 rounded-2xl border-2 border-brand-border bg-brand-surface p-3 text-center text-[12.5px] font-bold text-brand-ink">
              <div>
                <div className="text-brand-aa">Penulis</div>
                <div>{previewBook.departmentName}</div>
              </div>
              <div>
                <div className="text-brand-aa">Halaman</div>
                <div>{previewBook.pages} hlm</div>
              </div>
              <div>
                <div className="text-brand-aa">Ukuran</div>
                <div>{previewBook.fileSize}</div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-[12px] font-semibold text-brand-aa">
                * File PDF resmi akan terhubung ke Media Storage Laravel pada Tahap 2.
              </span>
              <button
                type="button"
                onClick={() => setPreviewBook(null)}
                className="gz-tbl kuning kecil shrink-0"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
