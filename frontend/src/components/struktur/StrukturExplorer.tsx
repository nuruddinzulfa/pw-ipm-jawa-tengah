"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import type { Department, Member, OrganizationPeriod } from "@/types/domain";

interface StrukturExplorerProps {
  periods: OrganizationPeriod[];
  allMembers: Member[];
  departments: Department[];
}

export function StrukturExplorer({ periods, allMembers, departments }: StrukturExplorerProps) {
  const activePeriodDefault = periods.find((p) => p.isActive)?.id ?? periods[0]?.id ?? 1;
  const [selectedPeriodId, setSelectedPeriodId] = useState<number>(activePeriodDefault);
  const [query, setQuery] = useState("");
  const [activeDeptModal, setActiveDeptModal] = useState<Department | null>(null);

  const periodMembers = useMemo(
    () => allMembers.filter((m) => m.periodId === selectedPeriodId),
    [allMembers, selectedPeriodId]
  );

  const ketua = periodMembers.find((m) => m.roleTier === "ketua");
  const sekretaris = periodMembers.find((m) => m.roleTier === "sekretaris");
  const bendahara = periodMembers.find((m) => m.roleTier === "bendahara");

  const filteredDepartments = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return departments;
    return departments.filter((d) => {
      const inDept = `${d.name} ${d.shortName} ${d.description}`.toLowerCase().includes(q);
      const inMembers = d.members.some((m) =>
        `${m.name} ${m.position}`.toLowerCase().includes(q)
      );
      return inDept || inMembers;
    });
  }, [departments, query]);

  return (
    <>
      {/* Period Selector + Top Org Tree */}
      <section id="pimpinan" className="gz-sek gz-krem">
        <div className="mx-auto max-w-[1280px]">
          <div className="gz-kepala">
            <div>
              <h2 className="gz-h">PIMPINAN HARIAN WILAYAH</h2>
              <p className="gz-sub">
                Susunan pimpinan inti PW IPM Jawa Tengah — dapat ditelusuri berdasarkan periode
                kepengurusan.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {periods.map((period) => (
                <button
                  key={period.id}
                  type="button"
                  onClick={() => setSelectedPeriodId(period.id)}
                  className={`rounded-full border-2 border-[#114E0E] px-4 py-2 text-[13.5px] font-extrabold transition ${
                    selectedPeriodId === period.id
                      ? "bg-[#388204] text-white shadow-[0_3px_0_#114E0E]"
                      : "bg-white text-[#114E0E] hover:bg-[#E4F3CF]"
                  }`}
                >
                  {period.name} {period.isActive ? "• Aktif" : ""}
                </button>
              ))}
            </div>
          </div>

          {/* 3D Poster Org Tree: KETUA -> Curved SVG Connector -> SEKRETARIS & BENDAHARA */}
          <div className="mx-auto flex max-w-[820px] flex-col items-center">
            {ketua && (
              <div className="w-full max-w-[330px] rounded-[34px] border-[3px] border-[#114E0E] bg-gradient-to-br from-[#1C6B16] to-[#114E0E] p-6 text-center text-white shadow-[9px_9px_0_#F6BE07]">
                <span className="inline-block rounded-full bg-[#F6BE07] px-3 py-0.5 text-[11.5px] font-extrabold text-[#114E0E]">
                  👑 {ketua.position}
                </span>
                {ketua.photoUrl ? (
                  <img
                    src={ketua.photoUrl}
                    alt={ketua.name}
                    className="mx-auto my-4 h-36 w-36 rounded-full border-4 border-[#F6BE07] object-cover object-top"
                  />
                ) : (
                  <div className="mx-auto my-4 flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#F6BE07] bg-white/15 text-[42px] font-bold">
                    {ketua.name.charAt(0)}
                  </div>
                )}
                <div
                  className="text-[36px] leading-none text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {ketua.name}
                </div>
                <div className="mt-1 text-[12.5px] font-semibold text-[#E4F3CF]">
                  {ketua.institution}
                </div>
              </div>
            )}

            {/* Curved Bright Green SVG Connector */}
            <svg
              width="340"
              height="68"
              viewBox="0 0 340 68"
              fill="none"
              className="hidden sm:block"
              aria-hidden="true"
            >
              <path
                d="M170 0V26C170 36 160 40 148 40H62C48 40 40 48 40 68"
                stroke="#5CAF04"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M170 0V26C170 36 180 40 192 40H278C292 40 300 48 300 68"
                stroke="#5CAF04"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-5 grid w-full grid-cols-1 gap-6 sm:mt-0 sm:grid-cols-2">
              {[sekretaris, bendahara].filter(Boolean).map((person) => (
                <div
                  key={person!.id}
                  className="rounded-[30px_30px_30px_10px] border-[2.5px] border-[#114E0E] bg-white p-6 text-center shadow-[6px_6px_0_#114E0E]"
                >
                  <span className="inline-block rounded-full bg-[#E4F3CF] px-3 py-0.5 text-[11.5px] font-extrabold text-[#114E0E]">
                    {person!.position}
                  </span>
                  <div className="mx-auto my-3.5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#114E0E] bg-[#FFF3C4] text-[30px] font-extrabold text-[#114E0E]">
                    {person!.name.charAt(0)}
                  </div>
                  <div
                    className="text-[30px] leading-none text-[#114E0E]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {person!.name}
                  </div>
                  <div className="mt-1 text-[12.5px] font-semibold text-[#388204]">
                    {person!.institution}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10 Bidang Kerja Grid + Live Search + Modal Detail */}
      <section id="bidang" className="gz-sek">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-8 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="gz-stiker mb-3 inline-flex">{departments.length} BIDANG KERJA</span>
              <h2 className="gz-h">JAJARAN BIDANG PW IPM JATENG</h2>
            </div>

            <div className="flex w-full flex-wrap items-center gap-3 md:w-auto">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari bidang atau nama pengurus..."
                aria-label="Cari bidang atau nama pengurus"
                className="w-full rounded-full border-2 border-[#114E0E] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#114E0E] shadow-[0_3px_0_#114E0E] placeholder:text-[#114E0E]/50 sm:w-[300px]"
              />
              <span className="rounded-full border-2 border-[#114E0E] bg-[#F6BE07] px-4 py-2 text-[13px] font-extrabold text-[#114E0E]">
                {filteredDepartments.length} bidang
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDepartments.map((dept, idx) => {
              const isActive = dept.site.status === "active";
              return (
                <article
                  key={dept.id}
                  className="flex flex-col justify-between rounded-[34px_34px_34px_10px] border-[2.5px] border-[#114E0E] bg-white p-6 shadow-[6px_6px_0_#114E0E] transition hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#114E0E] text-[26px] ${
                          idx % 2 === 0 ? "bg-[#E4F3CF]" : "bg-[#FFF3C4]"
                        }`}
                      >
                        {dept.emoji}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold uppercase ${
                            isActive
                              ? "bg-[#F6BE07] text-[#114E0E]"
                              : "bg-[#F3F9E8] text-[#388204]"
                          }`}
                        >
                          {isActive ? "Subweb Aktif" : "Segera Hadir"}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveDeptModal(dept)}
                          aria-label={`Lihat personel ${dept.shortName}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#114E0E] bg-[#F6BE07] text-[18px] font-black text-[#114E0E] shadow-[0_2px_0_#114E0E] hover:bg-[#5CAF04] hover:text-white"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <h3
                      className="mt-4 mb-1 text-[30px] leading-none font-normal text-[#114E0E]"
                      style={{ fontFamily: "var(--font-judul)" }}
                    >
                      {dept.name}
                    </h3>
                    <p className="mt-2 mb-4 text-[14px] leading-relaxed font-medium text-[#114E0E]/80">
                      {dept.description}
                    </p>
                  </div>

                  <div className="border-t-2 border-dashed border-[#CFE5B4] pt-4">
                    <div className="mb-3 text-[12.5px] font-bold text-[#388204]">
                      {dept.members.length} Pengurus Bidang • {dept.site.subdomain}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Link href={`/bidang/${dept.slug}`} className="gz-tbl kecil">
                        Buka Subwebsite →
                      </Link>
                      <button
                        type="button"
                        onClick={() => setActiveDeptModal(dept)}
                        className="gz-tbl putih kecil"
                      >
                        Personel
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Department Personnel Modal */}
      {activeDeptModal && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#114E0E]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Personel ${activeDeptModal.name}`}
          onClick={() => setActiveDeptModal(null)}
        >
          <div
            className="w-full max-w-[560px] rounded-[34px] border-[3px] border-[#114E0E] bg-white p-6 shadow-[10px_10px_0_#F6BE07]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="rounded-full bg-[#E4F3CF] px-3 py-0.5 text-[11.5px] font-extrabold text-[#114E0E]">
                  {activeDeptModal.emoji} {activeDeptModal.site.subdomain}
                </span>
                <h3
                  className="mt-2 mb-0 text-[34px] leading-none font-normal text-[#114E0E]"
                  style={{ fontFamily: "var(--font-judul)" }}
                >
                  {activeDeptModal.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveDeptModal(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#114E0E] bg-[#F3F9E8] font-extrabold text-[#114E0E] hover:bg-[#F6BE07]"
                aria-label="Tutup modal personel"
              >
                ✕
              </button>
            </div>

            <ul className="my-5 list-none space-y-2.5 p-0">
              {activeDeptModal.members.map((member) => (
                <li
                  key={member.id}
                  className="flex items-center justify-between rounded-2xl border-2 border-[#CFE5B4] bg-[#F3F9E8] px-4 py-3"
                >
                  <div>
                    <div className="text-[15px] font-extrabold text-[#114E0E]">{member.name}</div>
                    <div className="text-[12.5px] font-bold text-[#388204]">{member.position}</div>
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#114E0E]">
                    2026–2028
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex justify-end gap-3">
              <Link href={`/bidang/${activeDeptModal.slug}`} className="gz-tbl kecil">
                Kunjungi Subwebsite {activeDeptModal.shortName} →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
