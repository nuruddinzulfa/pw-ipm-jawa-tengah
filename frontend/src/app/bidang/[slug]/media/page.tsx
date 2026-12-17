import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { EditorialList } from "@/components/shared/NewsBento";
import { getDepartmentBySlug, getPublications } from "@/lib/repositories/content-repository";
import { getSubsiteLinkContext } from "@/lib/subsite-context";

export default async function DepartmentMediaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) notFound();
  const { basePath } = await getSubsiteLinkContext(slug);
  const publications = getPublications({ departmentSlug: dept.slug });

  return (
    <section className="gz-sek">
      <div className="mx-auto max-w-[1160px]">
        <Link href={basePath || "/"} className="gz-tbl putih kecil mb-6 inline-flex">
          ← Beranda {dept.shortName}
        </Link>
        <div className="gz-label mb-3">{dept.emoji} PUBLIKASI KHUSUS BIDANG</div>
        <h1 className="gz-h">BERITA & TULISAN {dept.shortName.toUpperCase()}</h1>
        <p className="gz-sub mb-10">
          Seluruh publikasi yang diterbitkan langsung oleh {dept.name}.
        </p>

        <EditorialList publications={publications} />
      </div>
    </section>
  );
}
