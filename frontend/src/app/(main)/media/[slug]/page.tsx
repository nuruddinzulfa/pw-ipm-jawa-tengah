import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { ReadingProgressBar, ShareArticleBar } from "@/components/media/ArticleDetailExtras";
import { getPublicationBySlug, getPublications } from "@/lib/repositories/content-repository";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pub = getPublicationBySlug(slug);
  if (!pub) return { title: "Publikasi Tidak Ditemukan" };
  return {
    title: pub.title,
    description: pub.excerpt,
  };
}

export default async function PublicationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const pub = getPublicationBySlug(slug);
  if (!pub) notFound();

  const related = getPublications()
    .filter((p) => p.slug !== pub.slug)
    .slice(0, 3);

  return (
    <>
      <ReadingProgressBar />

      <article className="px-[var(--sisi)] pt-8 pb-20">
        <div className="mx-auto max-w-[820px]">
          <Link href="/media" className="gz-tbl putih kecil mb-6 inline-flex">
            ← Semua publikasi
          </Link>

          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-brand-primary px-3.5 py-1 text-[12px] font-extrabold text-white">
              {pub.category}
            </span>
            {pub.departmentSlug ? (
              <Link
                href={`/bidang/${pub.departmentSlug}`}
                className="rounded-full border-2 border-brand-ink bg-brand-accent px-3.5 py-0.5 text-[12px] font-extrabold text-brand-ink"
              >
                Sumber: {pub.departmentName} →
              </Link>
            ) : (
              <span className="rounded-full bg-brand-tint px-3.5 py-1 text-[12px] font-extrabold text-brand-ink">
                Sumber: {pub.departmentName}
              </span>
            )}
          </div>

          <h1 className="gz-h text-[clamp(38px,5.2vw,60px)]">{pub.title}</h1>

          {/* Author + 3 Pale-Green Meta Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y-2 border-dashed border-brand-border py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-brand-ink bg-brand-accent text-[15px] font-extrabold text-brand-ink">
                {pub.authorName.charAt(0)}
              </span>
              <div>
                <div className="text-[12px] font-bold text-brand-aa">Ditulis oleh</div>
                <div className="text-[15px] font-extrabold text-brand-ink">
                  {pub.authorName} • <span className="font-semibold">{pub.authorRole}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-[12.5px] font-bold text-brand-ink">
              <span className="rounded-full bg-brand-tint px-3 py-1">📅 {pub.publishedLabel}</span>
              <span className="rounded-full bg-brand-tint px-3 py-1">👁 {pub.views} dibaca</span>
              <span className="rounded-full bg-brand-tint px-3 py-1">
                ⏱ {pub.readTimeMinutes} menit baca
              </span>
            </div>
          </div>

          {/* Rounded Cover Photo + Caption */}
          <figure className="my-7 overflow-hidden rounded-[34px] border-[2.5px] border-brand-ink bg-white shadow-[7px_7px_0_var(--brand-ink)]">
            <img
              src={pub.featuredImage}
              alt={pub.title}
              className="aspect-[16/9] w-full object-cover"
            />
            <figcaption className="border-t-2 border-brand-border bg-brand-surface px-5 py-3 text-[13px] font-semibold text-brand-ink/85">
              {pub.imageCaption}
            </figcaption>
          </figure>

          {/* Singkatnya TL;DR Callout */}
          <div className="my-7 rounded-[28px_28px_28px_8px] border-2 border-brand-ink bg-brand-highlight p-5 shadow-[5px_5px_0_var(--brand-ink)]">
            <div className="mb-1 text-[13px] font-extrabold tracking-wide text-brand-ink uppercase">
              ⚡ Singkatnya (TL;DR)
            </div>
            <p className="m-0 text-[15px] leading-relaxed font-semibold text-brand-ink">
              {pub.tldr}
            </p>
          </div>

          {/* Body Prose */}
          <div className="space-y-5 text-[16.5px] leading-[1.82] font-normal text-brand-ink">
            {pub.paragraphs.map((p, idx) => (
              <p key={idx} className="m-0">
                {p}
              </p>
            ))}
          </div>

          <ShareArticleBar title={pub.title} />
        </div>

        {/* Lanjut Baca Yang Ini — 3-Column Related Posts */}
        <div className="mx-auto mt-16 max-w-[1200px] border-t-2 border-dashed border-brand-border pt-12">
          <h2 className="gz-h mb-7">LANJUT BACA YANG INI</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/media/${item.slug}`}
                className="group overflow-hidden rounded-[30px_30px_30px_10px] border-2 border-brand-ink bg-white shadow-[5px_5px_0_var(--brand-ink)] transition hover:-translate-y-1"
              >
                <img
                  src={item.featuredImage}
                  alt={item.title}
                  className="aspect-[16/10] w-full border-b-2 border-brand-ink object-cover"
                />
                <div className="p-5">
                  <div className="mb-1.5 text-[12px] font-bold text-brand-aa">
                    {item.departmentName} • {item.publishedLabel}
                  </div>
                  <h3
                    className="m-0 text-[25px] leading-tight font-normal text-brand-ink group-hover:text-brand-aa"
                    style={{ fontFamily: "var(--font-judul)" }}
                  >
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
