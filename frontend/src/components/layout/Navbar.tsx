"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { BrandEmblem } from "@/components/shared/BrandEmblem";
import type { Department } from "@/types/domain";

interface NavbarProps {
  departments: Department[];
}

export function Navbar({ departments }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [sorotStyle, setSorotStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenAccordion(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleHoverItem = (e: React.MouseEvent<HTMLElement> | React.FocusEvent<HTMLElement>) => {
    const menuEl = menuRef.current;
    if (!menuEl) return;
    const itemRect = e.currentTarget.getBoundingClientRect();
    const menuRect = menuEl.getBoundingClientRect();
    setSorotStyle({
      left: itemRect.left - menuRect.left,
      width: itemRect.width,
      opacity: 1,
    });
  };

  const handleLeaveMenu = () => {
    setSorotStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  const isProfilActive =
    pathname.startsWith("/profil") || pathname.startsWith("/struktur") || pathname.startsWith("/kontak");
  const isBidangActive = pathname.startsWith("/bidang");
  const isMediaActive = pathname.startsWith("/media");

  return (
    <header id="nav" className={`nav-wrap ${scrolled ? "scrolled" : ""}`}>
      <nav className="nav-isi" aria-label="Navigasi utama PW IPM Jawa Tengah">
        <div className="nav-kilap" aria-hidden="true" />

        {/* Brand Logo */}
        <Link href="/" className="nav-brand">
          <BrandEmblem size={44} className="nav-brand-emblem" />
          <div className="leading-none">
            <span
              className="block text-[22px] tracking-[0.02em] text-brand-ink"
              style={{ fontFamily: "var(--font-judul)" }}
            >
              PW IPM JATENG
            </span>
            <span className="block text-[10.5px] font-bold tracking-[0.04em] text-brand-aa uppercase">
              Pelajar Berkemajuan
            </span>
          </div>
        </Link>

        {/* Desktop Horizontal Menu with Gliding Hover Pill */}
        <ul
          ref={menuRef}
          className="nav-menu-desktop"
          onMouseLeave={handleLeaveMenu}
        >
          <span
            aria-hidden="true"
            className="menu-sorot"
            style={{
              transform: `translate3d(${sorotStyle.left}px, -50%, 0)`,
              width: `${sorotStyle.width}px`,
              opacity: sorotStyle.opacity,
            }}
          />

          <li onMouseEnter={handleHoverItem} onFocus={handleHoverItem}>
            <Link href="/" className={`nav-link ${pathname === "/" ? "aktif" : ""}`}>
              Beranda
            </Link>
          </li>

          {/* Dropdown Profil */}
          <li
            className="nav-item-has-sub relative"
            onMouseEnter={handleHoverItem}
            onFocus={handleHoverItem}
          >
            <button
              type="button"
              className={`nav-link ${isProfilActive ? "aktif" : ""}`}
              aria-haspopup="true"
            >
              Profil
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="nav-dropdown" role="menu">
              <Link href="/profil" className="nav-sub-item" role="menuitem">
                <span className="nav-sub-dot" />
                <div>
                  <div className="text-[14px] font-bold text-brand-ink">Profil Organisasi</div>
                  <div className="text-[12px] font-semibold text-brand-aa">
                    Sejarah, visi misi & identitas PW
                  </div>
                </div>
              </Link>
              <Link href="/struktur" className="nav-sub-item" role="menuitem">
                <span className="nav-sub-dot" />
                <div>
                  <div className="text-[14px] font-bold text-brand-ink">Struktur Pimpinan</div>
                  <div className="text-[12px] font-semibold text-brand-aa">
                    Pimpinan wilayah & jajaran bidang
                  </div>
                </div>
              </Link>
              <Link href="/kontak" className="nav-sub-item" role="menuitem">
                <span className="nav-sub-dot" />
                <div>
                  <div className="text-[14px] font-bold text-brand-ink">Kontak & Sekretariat</div>
                  <div className="text-[12px] font-semibold text-brand-aa">
                    Kanal komunikasi & kolaborasi
                  </div>
                </div>
              </Link>
            </div>
          </li>

          {/* Mega Menu Bidang -> Subwebsites (UI/UX Spec 3.1) */}
          <li
            className="nav-item-has-sub relative"
            onMouseEnter={handleHoverItem}
            onFocus={handleHoverItem}
          >
            <button
              type="button"
              className={`nav-link ${isBidangActive ? "aktif" : ""}`}
              aria-haspopup="true"
            >
              Bidang
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="nav-dropdown mega" role="menu">
              <div className="mb-2 flex items-center justify-between px-3 pt-1">
                <span className="text-[11.5px] font-bold tracking-[0.06em] text-brand-aa uppercase">
                  Subwebsite Bidang PW IPM Jawa Tengah
                </span>
                <span className="rounded-full bg-brand-tint px-2.5 py-0.5 text-[11px] font-bold text-brand-ink">
                  Shared Platform
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                {departments.map((dept) => {
                  const isActive = dept.site.status === "active";
                  return (
                    <Link
                      key={dept.id}
                      href={`/bidang/${dept.slug}`}
                      className="nav-sub-item"
                      role="menuitem"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-tint text-[15px]">
                        {dept.emoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-[13.5px] font-bold text-brand-ink">
                            {dept.shortName}
                          </span>
                          <span
                            className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9.5px] font-bold uppercase ${
                              isActive
                                ? "bg-brand-accent text-brand-ink"
                                : "bg-brand-surface text-brand-aa"
                            }`}
                          >
                            {isActive ? "Aktif" : "Segera"}
                          </span>
                        </div>
                        <div className="truncate text-[11.5px] font-semibold text-brand-aa">
                          {dept.site.subdomain}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </li>

          {/* Dropdown Media */}
          <li
            className="nav-item-has-sub relative"
            onMouseEnter={handleHoverItem}
            onFocus={handleHoverItem}
          >
            <button
              type="button"
              className={`nav-link ${isMediaActive ? "aktif" : ""}`}
              aria-haspopup="true"
            >
              Media
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="nav-dropdown" role="menu">
              <Link href="/media" className="nav-sub-item" role="menuitem">
                <span className="nav-sub-dot" />
                <div>
                  <div className="text-[14px] font-bold text-brand-ink">Semua Publikasi</div>
                  <div className="text-[12px] font-semibold text-brand-aa">
                    Pencarian global lintas bidang
                  </div>
                </div>
              </Link>
              <Link href="/media?type=berita" className="nav-sub-item" role="menuitem">
                <span className="nav-sub-dot" />
                <div>
                  <div className="text-[14px] font-bold text-brand-ink">Berita</div>
                  <div className="text-[12px] font-semibold text-brand-aa">
                    Kabar kegiatan PW & bidang
                  </div>
                </div>
              </Link>
              <Link href="/media?type=artikel" className="nav-sub-item" role="menuitem">
                <span className="nav-sub-dot" />
                <div>
                  <div className="text-[14px] font-bold text-brand-ink">Artikel & Opini</div>
                  <div className="text-[12px] font-semibold text-brand-aa">
                    Gagasan dan literasi pelajar Jateng
                  </div>
                </div>
              </Link>
            </div>
          </li>

          <li onMouseEnter={handleHoverItem} onFocus={handleHoverItem}>
            <Link href="/agenda" className={`nav-link ${pathname.startsWith("/agenda") ? "aktif" : ""}`}>
              Agenda
            </Link>
          </li>

          <li onMouseEnter={handleHoverItem} onFocus={handleHoverItem}>
            <Link href="/galeri" className={`nav-link ${pathname.startsWith("/galeri") ? "aktif" : ""}`}>
              Galeri
            </Link>
          </li>

          <li onMouseEnter={handleHoverItem} onFocus={handleHoverItem}>
            <Link href="/pustaka" className={`nav-link ${pathname.startsWith("/pustaka") ? "aktif" : ""}`}>
              Pustaka
            </Link>
          </li>
        </ul>

        {/* Yellow Standout CTA Pill (KPI Organisasi) */}
        <div className="nav-cta-desktop relative z-[2] flex items-center gap-2">
          <Link href="/kpi" className="nav-cta">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 20V10M10 20V4M16 20V14M22 20V7"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
            KPI Organisasi
          </Link>
        </div>

        {/* Mobile Circular Green Hamburger Button */}
        <button
          type="button"
          className="nav-toggle"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Floating Rounded Dropdown Card Drawer */}
      {mobileOpen && (
        <div className="nav-mobile-drawer" role="dialog" aria-label="Menu navigasi mobile">
          <div className="flex flex-col gap-1.5">
            <Link
              href="/"
              className={`rounded-full px-4 py-3 text-[15px] font-bold ${
                pathname === "/" ? "bg-brand-aa text-white" : "text-brand-ink hover:bg-brand-surface"
              }`}
            >
              Beranda
            </Link>

            {/* Profil Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setOpenAccordion(openAccordion === "profil" ? null : "profil")}
                className="flex w-full items-center justify-between rounded-full px-4 py-3 text-[15px] font-bold text-brand-ink hover:bg-brand-surface"
                aria-expanded={openAccordion === "profil"}
              >
                <span>Profil</span>
                <span className={`transition-transform ${openAccordion === "profil" ? "rotate-180" : ""}`}>▾</span>
              </button>
              {openAccordion === "profil" && (
                <div className="mt-1 flex flex-col gap-1 rounded-[24px] bg-brand-surface p-2">
                  <Link href="/profil" className="rounded-2xl px-3.5 py-2.5 text-[14px] font-bold text-brand-ink">
                    Profil Organisasi
                  </Link>
                  <Link href="/struktur" className="rounded-2xl px-3.5 py-2.5 text-[14px] font-bold text-brand-ink">
                    Struktur Pimpinan
                  </Link>
                  <Link href="/kontak" className="rounded-2xl px-3.5 py-2.5 text-[14px] font-bold text-brand-ink">
                    Kontak & Sekretariat
                  </Link>
                </div>
              )}
            </div>

            {/* Bidang Expandable Accordion (UI/UX Spec 5.9) */}
            <div>
              <button
                type="button"
                onClick={() => setOpenAccordion(openAccordion === "bidang" ? null : "bidang")}
                className="flex w-full items-center justify-between rounded-full px-4 py-3 text-[15px] font-bold text-brand-ink hover:bg-brand-surface"
                aria-expanded={openAccordion === "bidang"}
              >
                <span>Bidang ({departments.length} Subwebsite)</span>
                <span className={`transition-transform ${openAccordion === "bidang" ? "rotate-180" : ""}`}>▾</span>
              </button>
              {openAccordion === "bidang" && (
                <div className="mt-1 grid grid-cols-1 gap-1 rounded-[24px] bg-brand-surface p-2">
                  {departments.map((dept) => (
                    <Link
                      key={dept.id}
                      href={`/bidang/${dept.slug}`}
                      className="flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-[14px] font-bold text-brand-ink hover:bg-brand-tint"
                    >
                      <span>
                        {dept.emoji} {dept.shortName}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          dept.site.status === "active"
                            ? "bg-brand-accent text-brand-ink"
                            : "bg-white text-brand-aa"
                        }`}
                      >
                        {dept.site.status === "active" ? "Aktif" : "Segera"}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/media"
              className={`rounded-full px-4 py-3 text-[15px] font-bold ${
                isMediaActive ? "bg-brand-aa text-white" : "text-brand-ink hover:bg-brand-surface"
              }`}
            >
              Media & Publikasi
            </Link>
            <Link
              href="/agenda"
              className={`rounded-full px-4 py-3 text-[15px] font-bold ${
                pathname.startsWith("/agenda") ? "bg-brand-aa text-white" : "text-brand-ink hover:bg-brand-surface"
              }`}
            >
              Agenda Kegiatan
            </Link>
            <Link
              href="/galeri"
              className={`rounded-full px-4 py-3 text-[15px] font-bold ${
                pathname.startsWith("/galeri") ? "bg-brand-aa text-white" : "text-brand-ink hover:bg-brand-surface"
              }`}
            >
              Galeri
            </Link>
            <Link
              href="/pustaka"
              className={`rounded-full px-4 py-3 text-[15px] font-bold ${
                pathname.startsWith("/pustaka") ? "bg-brand-aa text-white" : "text-brand-ink hover:bg-brand-surface"
              }`}
            >
              Pustaka Digital
            </Link>

            <div className="mt-2 border-t-2 border-dashed border-brand-border pt-3">
              <Link href="/kpi" className="nav-cta flex w-full justify-center">
                📊 Lihat KPI Organisasi
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
