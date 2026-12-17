import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { KpiSummaryCards } from "@/components/shared/KpiSummaryCards";
import { getDepartmentBySlug, getPublicKpis } from "@/lib/repositories/content-repository";
import { getSubsiteLinkContext } from "@/lib/subsite-context";

export default async function DepartmentKpiPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) notFound();
  const { basePath } = await getSubsiteLinkContext(slug);
  const kpis = getPublicKpis(dept.slug);

  return (
    <section className="gz-sek">
      <div className="mx-auto max-w-[1160px]">
        <Link href={basePath || "/"} className="gz-tbl putih kecil mb-6 inline-flex">
          ← Beranda {dept.shortName}
        </Link>
        <div className="gz-label mb-3">{dept.emoji} KPI PUBLIK BIDANG</div>
        <h1 className="gz-h">CAPAIAN KPI {dept.shortName.toUpperCase()}</h1>
        <p className="gz-sub mb-8">
          Hanya indikator {dept.shortName} yang telah lolos verifikasi Super Admin dan disetujui
          visibilitas publiknya yang ditampilkan di sini.
        </p>

        <KpiSummaryCards kpis={kpis} />
      </div>
    </section>
  );
}
