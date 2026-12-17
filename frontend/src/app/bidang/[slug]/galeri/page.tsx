import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { WashiTapeGallery } from "@/components/shared/GalleryComponents";
import { getDepartmentBySlug, getGalleries } from "@/lib/repositories/content-repository";
import { getSubsiteLinkContext } from "@/lib/subsite-context";

export default async function DepartmentGaleriPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) notFound();
  const { basePath } = await getSubsiteLinkContext(slug);
  const items = getGalleries({ departmentSlug: dept.slug });

  return (
    <section className="gz-sek">
      <div className="mx-auto max-w-[1160px]">
        <Link href={basePath || "/"} className="gz-tbl putih kecil mb-6 inline-flex">
          ← Beranda {dept.shortName}
        </Link>
        <div className="gz-label mb-3">{dept.emoji} GALERI DOKUMENTASI BIDANG</div>
        <h1 className="gz-h">DOKUMENTASI {dept.shortName.toUpperCase()}</h1>
        <p className="gz-sub mb-10">Album visual kegiatan yang diunggah oleh {dept.name}.</p>

        <WashiTapeGallery items={items} />
      </div>
    </section>
  );
}
