"use client";

import React, { useState } from "react";
import type { GalleryItem } from "@/types/domain";

export function GalleryMosaic({ items }: { items: GalleryItem[] }) {
  if (items.length === 0) {
    return (
      <div className="gz-card-speech p-8 text-center font-bold text-brand-ink">
        Belum ada dokumentasi galeri publik.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:auto-rows-[205px]">
      {items.slice(0, 5).map((item, idx) => {
        const isFirst = idx === 0;
        return (
          <figure
            key={item.id}
            className={`group relative m-0 overflow-hidden border-2 border-brand-ink bg-brand-ink ${
              isFirst
                ? "col-span-2 row-span-2 min-h-[300px] rounded-[34px_34px_8px_34px]"
                : "min-h-[175px] rounded-[28px]"
            }`}
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {isFirst && (
              <span className="absolute top-4 left-4 z-10 rounded-full border-2 border-brand-ink bg-brand-accent px-3.5 py-1 text-[12px] font-extrabold text-brand-ink shadow-[2px_2px_0_var(--brand-ink)]">
                ✨ Baru nih
              </span>
            )}

            <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-brand-ink via-brand-ink/85 to-transparent p-4 pt-12 text-white opacity-95 transition-all duration-300 group-hover:translate-y-0">
              <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                <span className="rounded-full bg-brand-accent px-2 py-0.5 text-brand-ink">
                  {item.departmentName}
                </span>
                <span className="text-brand-tint">{item.dateLabel}</span>
              </div>
              <div className="text-[14px] leading-snug font-bold">{item.title}</div>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export function WashiTapeGallery({ items }: { items: GalleryItem[] }) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  if (items.length === 0) {
    return (
      <div className="gz-card-neo p-10 text-center font-bold text-brand-ink">
        Tidak ada dokumentasi foto yang cocok dengan filter yang dipilih.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-8 pt-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <article
            key={item.id}
            className={`gz-washi group relative rounded-[28px] border-[3px] border-brand-ink bg-white p-3 transition-transform hover:-translate-y-1.5 ${
              idx % 2 === 0
                ? "shadow-[7px_7px_0_var(--brand-accent)]"
                : "shadow-[7px_7px_0_var(--brand-primary)]"
            }`}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border-2 border-brand-ink">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full border-2 border-brand-ink bg-brand-accent px-3 py-0.5 text-[11.5px] font-extrabold text-brand-ink">
                {item.category}
              </span>
              <button
                type="button"
                onClick={() => setSelected(item)}
                aria-label={`Perbesar foto ${item.title}`}
                className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border-2 border-brand-ink bg-white text-[15px] font-bold text-brand-ink shadow-[2px_2px_0_var(--brand-ink)] transition hover:scale-110 hover:bg-brand-accent"
              >
                ⤢
              </button>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-ink/95 to-transparent p-3.5 pt-10 text-white">
                <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-brand-ink">
                  {item.dateLabel}
                </span>
              </div>
            </div>

            <div className="mt-3 px-1.5 pb-1">
              <div className="text-[12px] font-extrabold text-brand-aa">{item.departmentName}</div>
              <h3
                className="mt-0.5 mb-1 text-[26px] leading-tight font-normal text-brand-ink"
                style={{ fontFamily: "var(--font-judul)" }}
              >
                {item.title}
              </h3>
              <p className="m-0 line-clamp-2 text-[13.5px] font-medium text-brand-ink/80">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-brand-ink/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-[780px] overflow-hidden rounded-[36px] border-[3px] border-brand-ink bg-white p-4 shadow-[10px_10px_0_var(--brand-accent)] sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-brand-accent px-3 py-1 text-[12px] font-extrabold text-brand-ink">
                  {selected.category}
                </span>
                <span className="rounded-full bg-brand-tint px-3 py-1 text-[12px] font-bold text-brand-ink">
                  {selected.departmentName} • {selected.dateLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-brand-ink bg-brand-surface text-base font-extrabold text-brand-ink hover:bg-brand-accent"
                aria-label="Tutup lightbox"
              >
                ✕
              </button>
            </div>

            <div className="overflow-hidden rounded-[24px] border-2 border-brand-ink">
              <img
                src={selected.imageUrl}
                alt={selected.title}
                className="max-h-[60vh] w-full object-cover"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3
                  className="m-0 text-[32px] leading-none font-normal text-brand-ink"
                  style={{ fontFamily: "var(--font-judul)" }}
                >
                  {selected.title}
                </h3>
                <p className="mt-1.5 mb-0 text-[14.5px] font-medium text-brand-ink/85">
                  {selected.description}
                </p>
              </div>
              <a href={selected.imageUrl} download className="gz-tbl kuning kecil">
                ⬇ Unduh Foto
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
