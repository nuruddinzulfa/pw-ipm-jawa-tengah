"use client";

import React, { useMemo, useState } from "react";
import { AgendaTicketCard } from "@/components/shared/AgendaTicketCard";
import type { Agenda, Department } from "@/types/domain";

interface AgendaExplorerProps {
  agendas: Agenda[];
  departments: Department[];
}

export function AgendaExplorer({ agendas, departments }: AgendaExplorerProps) {
  const [selectedDept, setSelectedDept] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  const categories = useMemo(
    () => ["Semua", ...Array.from(new Set(agendas.map((a) => a.category)))],
    [agendas]
  );

  const filtered = useMemo(() => {
    return agendas.filter((a) => {
      if (selectedDept === "pw" && a.departmentSlug !== null) return false;
      if (selectedDept !== "all" && selectedDept !== "pw" && a.departmentSlug !== selectedDept) {
        return false;
      }
      if (selectedCategory !== "Semua" && a.category !== selectedCategory) return false;
      return true;
    });
  }, [agendas, selectedDept, selectedCategory]);

  const upcoming = filtered.filter((a) => a.timing === "upcoming");
  const past = filtered.filter((a) => a.timing === "past");

  return (
    <>
      {/* Sticky Floating Capsule Filter Bar (BR-14 Filter Bidang) */}
      <div className="sticky top-[82px] z-30 px-[var(--sisi)] py-3">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 rounded-full border-2 border-[#114E0E] bg-white/95 px-5 py-3 shadow-[0_12px_28px_-14px_rgba(17,78,14,0.45)] backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border-2 border-[#114E0E] px-3.5 py-1 text-[12.5px] font-extrabold transition ${
                  selectedCategory === cat
                    ? "bg-[#388204] text-white"
                    : "bg-white text-[#114E0E] hover:bg-[#E4F3CF]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              aria-label="Filter agenda berdasarkan bidang"
              className="rounded-full border-2 border-[#114E0E] bg-[#F3F9E8] px-4 py-1.5 text-[13px] font-bold text-[#114E0E]"
            >
              <option value="all">Semua Penyelenggara</option>
              <option value="pw">PW IPM Jawa Tengah</option>
              {departments.map((d) => (
                <option key={d.id} value={d.slug}>
                  {d.shortName}
                </option>
              ))}
            </select>
            <span className="rounded-full bg-[#F6BE07] px-3 py-1 text-[12px] font-extrabold text-[#114E0E]">
              {filtered.length} agenda
            </span>
          </div>
        </div>
      </div>

      {/* Upcoming Agendas */}
      <section className="gz-sek pt-8">
        <div className="mx-auto max-w-[1120px]">
          <h2 className="gz-h mb-7">AKAN DATANG</h2>
          {upcoming.length === 0 ? (
            <div className="gz-card-neo p-8 text-center font-bold text-[#114E0E]">
              Belum ada agenda mendatang untuk filter bidang ini.
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {upcoming.map((agenda) => (
                <AgendaTicketCard key={agenda.id} agenda={agenda} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Past Agendas in Cream Band */}
      <section className="gz-sek gz-krem">
        <div className="mx-auto max-w-[1120px]">
          <h2 className="gz-h mb-7">SUDAH TERLAKSANA</h2>
          {past.length === 0 ? (
            <div className="rounded-[28px] border-2 border-[#114E0E] bg-white p-8 text-center font-bold text-[#114E0E]">
              Belum ada arsip agenda terlaksana untuk filter yang dipilih.
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {past.map((agenda) => (
                <AgendaTicketCard key={agenda.id} agenda={agenda} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
