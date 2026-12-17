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
        <div className="mb-10 flex flex-col gap-3 rounded-[32px] border-2 border-[#114E0E] bg-white p-4 shadow-[5px_5px_0_#114E0E] md:flex-row md:items-center md:justify-between">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari modul kaderisasi, tanfidz, panduan, atau ebook..."
            aria-label="Cari dokumen pustaka digital"
            className="w-full rounded-full border-2 border-[#114E0E] bg-[#F3F9E8]/70 px-5 py-2 text-[14px] font-semibold text-[#114E0E] md:max-w-[360px]"
          />

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border-2 border-[#114E0E] px-3.5 py-1.5 text-[12.5px] font-extrabold transition ${
                  selectedCategory === cat
                    ? "bg-[#388204] text-white"
                    : "bg-white text-[#114E0E] hover:bg-[#E4F3CF]"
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
                  <span className="rounded-full bg-[#F6BE07] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#114E0E]">
                    {book.category}
                  </span>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-[#E4F3CF]">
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
                  <div className="mt-3 h-1 w-14 rounded-full bg-[#F6BE07]" />
                  <p className="mt-2.5 mb-0 text-[12px] font-semibold text-[#E4F3CF]">
                    {book.author}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/20 pt-3 text-[11.5px] font-bold">
                  <span className="rounded-full bg-[#5CAF04] px-2.5 py-0.5 text-white">
                    PDF • {book.fileSize}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewBook(book)}
                    className="rounded-full bg-white/20 px-2.5 py-1 text-[11.5px] font-bold text-white hover:bg-[#F6BE07] hover:text-[#114E0E]"
                  >
                    Detail ⤢
                  </button>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 px-1">
                <span className="text-[12.5px] font-bold text-[#388204]">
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
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#114E0E]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={previewBook.title}
          onClick={() => setPreviewBook(null)}
        >
          <div
            className="w-full max-w-[540px] rounded-[34px] border-[3px] border-[#114E0E] bg-white p-6 shadow-[10px_10px_0_#F6BE07]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-full bg-[#E4F3CF] px-3 py-1 text-[12px] font-extrabold text-[#114E0E]">
                📚 {previewBook.category} • {previewBook.year}
              </span>
              <button
                type="button"
                onClick={() => setPreviewBook(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#114E0E] bg-[#F3F9E8] font-bold text-[#114E0E]"
                aria-label="Tutup pratinjau"
              >
                ✕
              </button>
            </div>

            <h3
              className="mt-3 mb-2 text-[34px] leading-none font-normal text-[#114E0E]"
              style={{ fontFamily: "var(--font-judul)" }}
            >
              {previewBook.title}
            </h3>
            <p className="text-[14.5px] leading-relaxed font-medium text-[#114E0E]/85">
              {previewBook.summary}
            </p>

            <div className="my-4 grid grid-cols-3 gap-2 rounded-2xl border-2 border-[#CFE5B4] bg-[#F3F9E8] p-3 text-center text-[12.5px] font-bold text-[#114E0E]">
              <div>
                <div className="text-[#388204]">Penulis</div>
                <div>{previewBook.departmentName}</div>
              </div>
              <div>
                <div className="text-[#388204]">Halaman</div>
                <div>{previewBook.pages} hlm</div>
              </div>
              <div>
                <div className="text-[#388204]">Ukuran</div>
                <div>{previewBook.fileSize}</div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-[12px] font-semibold text-[#388204]">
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
