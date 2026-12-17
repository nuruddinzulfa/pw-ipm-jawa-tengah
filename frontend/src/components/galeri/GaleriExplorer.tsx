"use client";

import React, { useMemo, useState } from "react";
import { WashiTapeGallery } from "@/components/shared/GalleryComponents";
import type { Department, GalleryItem } from "@/types/domain";

interface GaleriExplorerProps {
  items: GalleryItem[];
  departments: Department[];
}

export function GaleriExplorer({ items, departments }: GaleriExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedDept, setSelectedDept] = useState("all");

  const categories = useMemo(
    () => ["Semua", ...Array.from(new Set(items.map((i) => i.category)))],
    [items]
  );

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (selectedCategory !== "Semua" && item.category !== selectedCategory) return false;
      if (selectedDept === "pw" && item.departmentSlug !== null) return false;
      if (selectedDept !== "all" && selectedDept !== "pw" && item.departmentSlug !== selectedDept) {
        return false;
      }
      return true;
    });
  }, [items, selectedCategory, selectedDept]);

  return (
    <section className="gz-sek pt-4">
      <div className="mx-auto max-w-[1280px]">
        {/* Sticky Floating Filter Capsule */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 rounded-full border-2 border-[#114E0E] bg-white px-5 py-3 shadow-[0_12px_28px_-14px_rgba(17,78,14,0.45)]">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border-2 border-[#114E0E] px-4 py-1 text-[12.5px] font-extrabold transition ${
                  selectedCategory === cat
                    ? "bg-[#388204] text-white"
                    : "bg-white text-[#114E0E] hover:bg-[#E4F3CF]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            aria-label="Filter galeri berdasarkan bidang"
            className="rounded-full border-2 border-[#114E0E] bg-[#F3F9E8] px-4 py-1.5 text-[13px] font-bold text-[#114E0E]"
          >
            <option value="all">Semua Bidang</option>
            <option value="pw">PW IPM Jawa Tengah</option>
            {departments.map((d) => (
              <option key={d.id} value={d.slug}>
                {d.shortName}
              </option>
            ))}
          </select>
        </div>

        <WashiTapeGallery items={filtered} />
      </div>
    </section>
  );
}
