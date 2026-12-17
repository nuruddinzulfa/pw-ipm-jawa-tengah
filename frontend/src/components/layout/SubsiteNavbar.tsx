"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { BrandEmblem } from "@/components/shared/BrandEmblem";
import type { Department } from "@/types/domain";

interface SubsiteNavbarProps {
  department: Department;
  basePath: string; // "" on subdomain (ti.ipmjateng.or.id) or "/bidang/ti" on fallback path
  mainSiteHref: string;
}

export function SubsiteNavbar({ department, basePath, mainSiteHref }: SubsiteNavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const toHref = (sub: string) => {
    if (!sub) return basePath || "/";
    return `${basePath}${sub}`;
  };

  const links = [
    { label: "Beranda", href: toHref("") },
    { label: "Struktur", href: toHref("/struktur") },
    { label: "Program Kerja", href: toHref("/program") },
    { label: "Publikasi", href: toHref("/media") },
    { label: "Agenda", href: toHref("/agenda") },
    { label: "Galeri", href: toHref("/galeri") },
  ];

  const isActive = (href: string) => {
    const normalizedPath = pathname.replace(/\/$/, "") || "/";
    const normalizedHref = href.replace(/\/$/, "") || "/";
    if (normalizedHref === (basePath || "/")) {
      return normalizedPath === normalizedHref || normalizedPath === `/bidang/${department.slug}`;
    }
    return normalizedPath.endsWith(href.replace(basePath, ""));
  };

  return (
    <header id="nav" className={`nav-wrap ${scrolled ? "scrolled" : ""}`}>
      <nav className="nav-isi" aria-label={`Navigasi ${department.shortName}`}>
        <div className="nav-kilap" aria-hidden="true" />

        <div className="relative z-[2] flex items-center gap-3">
          <Link href={toHref("")} className="nav-brand">
            <BrandEmblem size={40} className="nav-brand-emblem" />
            <div className="leading-none">
              <span
                className="flex items-center gap-1.5 text-[21px] tracking-[0.02em] text-brand-ink"
                style={{ fontFamily: "var(--font-judul)" }}
              >
                <span>{department.emoji}</span>
                <span>{department.shortName}</span>
              </span>
              <span className="block text-[10.5px] font-bold tracking-[0.04em] text-brand-aa uppercase">
                PW IPM Jawa Tengah
              </span>
            </div>
          </Link>

          <Link
            href={mainSiteHref}
            className="hidden rounded-full border border-brand-border bg-brand-surface px-3 py-1 text-[12px] font-bold text-brand-ink transition hover:bg-brand-tint sm:inline-flex"
          >
            ← Portal PW
          </Link>
        </div>

        <ul className="nav-menu-desktop">
          {links.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={`nav-link ${isActive(item.href) ? "aktif" : ""}`}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-cta-desktop relative z-[2]">
          <Link href={toHref("/kpi")} className="nav-cta">
            📊 KPI Bidang
          </Link>
        </div>

        <button
          type="button"
          className="nav-toggle"
          aria-label={mobileOpen ? "Tutup menu bidang" : "Buka menu bidang"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>

      {mobileOpen && (
        <div className="nav-mobile-drawer" role="dialog" aria-label={`Menu ${department.shortName}`}>
          <div className="flex flex-col gap-1.5">
            <Link
              href={mainSiteHref}
              className="rounded-full bg-brand-surface px-4 py-2.5 text-[13.5px] font-bold text-brand-aa"
            >
              ← Kembali ke Portal Utama PW IPM Jateng
            </Link>
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-3 text-[15px] font-bold ${
                  isActive(item.href) ? "bg-brand-aa text-white" : "text-brand-ink hover:bg-brand-surface"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 border-t-2 border-dashed border-brand-border pt-3">
              <Link href={toHref("/kpi")} className="nav-cta flex w-full justify-center">
                📊 KPI {department.shortName}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
