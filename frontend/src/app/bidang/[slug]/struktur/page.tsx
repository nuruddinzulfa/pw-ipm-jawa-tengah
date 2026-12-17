import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { getDepartmentBySlug } from "@/lib/repositories/content-repository";
import { getSubsiteLinkContext } from "@/lib/subsite-context";

export default async function DepartmentStrukturPage({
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
        <div className="gz-label mb-3">{dept.emoji} STRUKTUR PENGURUS BIDANG • PERIODE 2026–2028</div>
        <h1 className="gz-h">PERSONEL {dept.name.toUpperCase()}</h1>
        <p className="gz-sub mb-10">
          Susunan personalia bidang yang mengikuti periode kepengurusan PW IPM Jawa Tengah.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dept.members.map((member, idx) => (
            <article
              key={member.id}
              className={`rounded-[32px_32px_32px_10px] border-[2.5px] border-brand-ink p-6 text-center ${
                idx === 0
                  ? "bg-brand-ink text-white shadow-[7px_7px_0_var(--brand-accent)]"
                  : "bg-white text-brand-ink shadow-[6px_6px_0_var(--brand-ink)]"
              }`}
            >
              <div
                className={`mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-brand-ink text-[30px] font-extrabold ${
                  idx === 0 ? "bg-brand-accent text-brand-ink" : "bg-brand-tint text-brand-ink"
                }`}
              >
                {member.name.charAt(0)}
              </div>
              <span
                className={`inline-block rounded-full px-3 py-0.5 text-[11px] font-extrabold ${
                  idx === 0 ? "bg-white/20 text-brand-accent" : "bg-brand-highlight text-brand-ink"
                }`}
              >
                {member.position}
              </span>
              <h2
                className="mt-3 mb-0 text-[28px] leading-tight font-normal"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {member.name}
              </h2>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
