import type { Metadata } from "next";
import React from "react";
import { AgendaExplorer } from "@/components/agenda/AgendaExplorer";
import { DarkCtaBanner } from "@/components/shared/DarkCtaBanner";
import { InnerHero } from "@/components/shared/InnerHero";
import { getAgendas, getDepartments } from "@/lib/repositories/content-repository";

export const metadata: Metadata = {
  title: "Agenda Kegiatan",
  description: "Kalender agenda terpadu PW IPM Jawa Tengah dan seluruh bidang.",
};

export default function AgendaPage() {
  const agendas = getAgendas();
  const departments = getDepartments();
  const nextAgenda = agendas.find((a) => a.timing === "upcoming") ?? agendas[0];

  return (
    <>
      <InnerHero
        eyebrow="AGENDA AGREGAT • PW & SELURUH BIDANG"
        titleLine1="AGENDA"
        titleLine2="TERKINI JATENG"
        description="Seluruh agenda PW IPM Jawa Tengah dan bidang-bidang tampil dalam satu halaman terpadu. Saring sesuai bidang favoritmu dan jangan sampai kelewatan!"
        chips={["Daftar Online", "Filter Lintas Bidang", "Identitas Penyelenggara Jelas"]}
        topSticker="SAVE THE DATE"
        bottomSticker="GAS IKUT"
        rightWidget={
          <div className="rounded-[24px] bg-brand-ink p-5 text-white">
            <span className="rounded-full bg-brand-accent px-3 py-0.5 text-[11px] font-extrabold text-brand-ink">
              📅 AGENDA TERDEKAT
            </span>
            {nextAgenda && (
              <>
                <div className="mt-4 flex items-center gap-4">
                  <div className="flex flex-col items-center justify-center rounded-2xl bg-brand-primary px-4 py-2 text-center">
                    <span
                      className="text-[42px] leading-none"
                      style={{ fontFamily: "var(--font-judul)" }}
                    >
                      {nextAgenda.dayNumber}
                    </span>
                    <span className="text-[10.5px] font-extrabold text-brand-highlight">
                      {nextAgenda.monthYear}
                    </span>
                  </div>
                  <div>
                    <div className="text-[11.5px] font-bold text-brand-accent">
                      {nextAgenda.departmentName}
                    </div>
                    <div
                      className="mt-0.5 text-[24px] leading-tight"
                      style={{ fontFamily: "var(--font-judul)" }}
                    >
                      {nextAgenda.title}
                    </div>
                  </div>
                </div>
                <div className="mt-4 border-t border-white/20 pt-3 text-[12.5px] font-semibold text-brand-tint">
                  📍 {nextAgenda.location}
                </div>
              </>
            )}
          </div>
        }
      />

      <AgendaExplorer agendas={agendas} departments={departments} />

      <DarkCtaBanner />
    </>
  );
}
