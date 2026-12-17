import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { getDepartmentBySlug } from "@/lib/repositories/content-repository";
import { getSubsiteLinkContext } from "@/lib/subsite-context";

export default async function DepartmentProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) notFound();
  const { basePath } = await getSubsiteLinkContext(slug);

  return (
    <section className="gz-sek">
      <div className="mx-auto max-w-[1160px]">
        <Link href={basePath || "/"} className="gz-tbl putih kecil mb-6 inline-flex">
          ← Beranda {dept.shortName}
        </Link>
        <div className="gz-label mb-3">{dept.emoji} PROGRAM KERJA BIDANG</div>
        <h1 className="gz-h">PROGRAM & AKTIVITAS {dept.shortName.toUpperCase()}</h1>
        <p className="gz-sub mb-10">{dept.description}</p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {dept.programs.map((prog) => (
            <article key={prog.id} className="gz-card-neo p-7">
              <div className="mb-3 flex flex-wrap gap-2">
                {prog.flagship && (
                  <span className="rounded-full bg-brand-accent px-3 py-0.5 text-[11.5px] font-extrabold text-brand-ink">
                    ★ Program Unggulan
                  </span>
                )}
                <span className="rounded-full bg-brand-tint px-3 py-0.5 text-[11.5px] font-extrabold text-brand-ink uppercase">
                  {prog.status}
                </span>
              </div>
              <h2
                className="m-0 text-[32px] leading-tight font-normal text-brand-ink"
                style={{ fontFamily: "var(--font-judul)" }}
              >
                {prog.title}
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-relaxed font-medium text-brand-ink/85">
                {prog.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-4 border-t-2 border-dashed border-brand-border pt-3 text-[13px] font-bold text-brand-aa">
                <span>📅 {prog.timeline}</span>
                <span>🎯 {prog.targetAudience}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
