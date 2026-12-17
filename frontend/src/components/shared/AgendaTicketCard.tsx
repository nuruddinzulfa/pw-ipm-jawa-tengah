import Link from "next/link";
import React from "react";
import type { Agenda } from "@/types/domain";

export function AgendaTicketCard({ agenda }: { agenda: Agenda }) {
  const isPast = agenda.timing === "past";

  return (
    <article className="gz-tiket">
      {/* Perforated Left Date Stub */}
      <div className="gz-tiket-stub">
        <span
          className="text-[56px] leading-none font-normal text-white"
          style={{ fontFamily: "var(--font-judul)" }}
        >
          {agenda.dayNumber}
        </span>
        <span className="mt-1 rounded-full bg-[#F6BE07] px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide text-[#114E0E] uppercase">
          {agenda.monthYear}
        </span>
      </div>

      {/* Middle Details */}
      <div className="flex flex-col justify-center p-5 sm:p-6">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#E4F3CF] px-3 py-0.5 text-[11.5px] font-extrabold text-[#114E0E]">
            {agenda.category}
          </span>
          {agenda.departmentSlug ? (
            <Link
              href={`/bidang/${agenda.departmentSlug}`}
              className="rounded-full border border-[#CFE5B4] bg-[#F3F9E8] px-3 py-0.5 text-[11.5px] font-bold text-[#388204] hover:bg-[#E4F3CF]"
            >
              Penyelenggara: {agenda.departmentName}
            </Link>
          ) : (
            <span className="rounded-full border border-[#CFE5B4] bg-[#F3F9E8] px-3 py-0.5 text-[11.5px] font-bold text-[#388204]">
              Penyelenggara: {agenda.organizerName}
            </span>
          )}
        </div>

        <h3
          className="m-0 text-[clamp(24px,2.8vw,34px)] leading-[1.05] font-normal text-[#114E0E]"
          style={{ fontFamily: "var(--font-judul)" }}
        >
          {agenda.title}
        </h3>

        <p className="mt-2 mb-3 text-[14px] leading-relaxed font-medium text-[#114E0E]/80">
          {agenda.description}
        </p>

        <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] font-bold text-[#114E0E]">
          <span>🕒 {agenda.timeRange}</span>
          <span>📍 {agenda.location}</span>
        </div>
      </div>

      {/* Right Countdown & Action */}
      <div className="flex flex-row items-center justify-between gap-3 border-t-2 border-dashed border-[#CFE5B4] bg-[#F3F9E8]/70 px-5 py-4 lg:flex-col lg:justify-center lg:border-t-0 lg:border-l-2 lg:px-6">
        <span
          className={`rounded-full border-2 border-[#114E0E] px-3.5 py-1 text-[12.5px] font-extrabold whitespace-nowrap ${
            isPast ? "bg-white text-[#114E0E]" : "bg-[#F6BE07] text-[#114E0E] shadow-[0_3px_0_#114E0E]"
          }`}
        >
          {agenda.countdownLabel}
        </span>

        {!isPast && agenda.registrationUrl ? (
          <a
            href={agenda.registrationUrl}
            target="_blank"
            rel="noreferrer"
            className="gz-tbl kecil"
          >
            Daftar →
          </a>
        ) : (
          <span className="rounded-full border border-dashed border-[#388204] px-3 py-1 text-[12px] font-bold text-[#388204]">
            {isPast ? "Arsip Kegiatan" : "Info Terbuka"}
          </span>
        )}
      </div>
    </article>
  );
}
