import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { AgendaTicketCard } from "@/components/shared/AgendaTicketCard";
import { getAgendas, getDepartmentBySlug } from "@/lib/repositories/content-repository";
import { getSubsiteLinkContext } from "@/lib/subsite-context";

export default async function DepartmentAgendaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) notFound();
  const { basePath } = await getSubsiteLinkContext(slug);
  const agendas = getAgendas({ departmentSlug: dept.slug });

  return (
    <section className="gz-sek">
      <div className="mx-auto max-w-[1100px]">
        <Link href={basePath || "/"} className="gz-tbl putih kecil mb-6 inline-flex">
          ← Beranda {dept.shortName}
        </Link>
        <div className="gz-label mb-3">{dept.emoji} AGENDA BIDANG</div>
        <h1 className="gz-h">JADWAL KEGIATAN {dept.shortName.toUpperCase()}</h1>
        <p className="gz-sub mb-10">
          Agenda resmi yang diselenggarakan oleh {dept.name} (otomatis teragregasi ke halaman
          Agenda PW).
        </p>

        {agendas.length === 0 ? (
          <div className="gz-card-neo p-8 text-center font-bold text-brand-ink">
            Belum ada agenda terjadwal untuk {dept.shortName}.
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {agendas.map((agenda) => (
              <AgendaTicketCard key={agenda.id} agenda={agenda} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
