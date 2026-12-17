# Design System Specification v2.1 — Ekosistem Digital PW IPM Jawa Tengah

Dokumen ini menetapkan sistem desain orisinal **PW IPM Jawa Tengah** dengan identitas warna **Sogan Bata Surakarta & Gold** (terinspirasi akar sejarah lahirnya IPM di Surakarta 1961 dan warna emas jas IPM) yang dipadukan dengan arsitektur layout Neo-Brutalist modern.

Seluruh warna didefinisikan secara terpusat melalui **Semantic Design Tokens** di `frontend/src/styles/tokens.css` dan diekspos sebagai utilitas Tailwind CSS v4 via blok `@theme` di `frontend/src/app/globals.css`.

---

## 1. Identitas Visual & Palet Warna Resmi (WCAG AA/AAA Verified)

| Semantic Token (`@theme` / `:root`) | HEX / Nilai | Kontras & Peran |
|---|---|---|
| `--brand-primary` (`brand-primary`) | `#C2410C` | **Terracotta Bata Surakarta** — tombol primer, tag eyebrow hero, gelembung chat keluar, gelombang tengah (**5.18:1** dgn putih, AA) |
| `--brand-primary-hover` (`brand-primary-hover`) | `#A83608` | Hover fill tombol primer |
| `--brand-aa` (`brand-aa`) | `#9A3412` | **Burnt Sogan AA** (**7.4:1** dgn putih, AAA) — pill navbar aktif, tombol hamburger mobile, sublabel dropdown |
| `--brand-ink` (`brand-ink`) | `#2E140B` | **Deep Espresso-Mahogany** (**15.6:1** di atas putih, AAA) — seluruh teks utama, border Neo-Brutalist `2px–3px`, hard offset shadows, banner gelap, badan footer |
| `--brand-dark` (`brand-dark`) | `#542212` | **Rich Mahogany Sogan** — stop kedua gradien permukaan gelap (`150deg, #2E140B → #542212`) |
| `--brand-ink-deep` (`brand-ink-deep`) | `#1A0A05` | Bibir/bayangan terdalam tombol gelap & banner |
| `--brand-accent` (`brand-accent`) | `#F5B700` | **Emas Pelajar IPM** (**10.1:1** dgn `#2E140B`, AAA) — tombol CTA emas, stiker miring, garis bergelombang H2, `<mark>`, offset shadow |
| `--brand-accent-dark` (`brand-accent-dark`) | `#C48F00` | Bibir bawah tombol CTA emas (`0 3px 0`) |
| `--brand-surface` (`brand-surface`) | `#FFF7ED` | **Warm Sand Cream** — pita section *rounded* (`72px` desktop / `44px` mobile) & akordeon mobile |
| `--brand-tint` (`brand-tint`) | `#FFEDD5` | **Soft Peach-Sand** — pill badge, lingkaran nomor pilar, lingkaran ikon emoji, hover item dropdown |
| `--brand-border` (`brand-border`) | `#FED7AA` | **Warm Terracotta Border** — border chip ringkas hero, garis putus-putus, gelombang jauh footer |
| `--brand-highlight` (`brand-highlight`) | `#FEF3C7` | **Soft Butter-Gold** — latar featured card berita/artikel, callout TL;DR, box transparansi KPI |
| `--brand-phone-bg` (`brand-phone-bg`) | `#FFF8F1` | Kanvas layar chat hangat di dalam mockup iPhone hero |

### Gradien & Tekstur Khas
- **Warm Graph-Paper Body Canvas**: `90px × 90px` grid garis `rgba(46, 20, 11, 0.055)` di atas `#FFFFFF`.
- **Footer Dot Matrix**: `22px × 22px` radial dot `rgba(255, 255, 255, 0.08)` di atas `#2E140B`.
- **Hero H1 Baris 1**: `linear-gradient(180deg, #C2410C, #9A3412)` dengan `background-clip: text`.
- **Hero H1 Baris 2**: `linear-gradient(180deg, #7C2D12, #2E140B)` dengan `background-clip: text`.
- **Dark Surface**: `linear-gradient(150deg, #2E140B, #542212)` untuk kotak kutipan sambutan & banner CTA bawah.
- **Footer Heading Gold**: `linear-gradient(180deg, #FFE98A 0%, #F5B700 52%, #D99B00 100%)`.

---

## 2. Tipografi & Sudut Asimetris

- **Font Stack**: `Big Shoulders Display` (Hero H1 & Nameplate 3D), `Bebas Neue` (H2/H3/Footer), `Inter` (Body & UI).
- **Container & Spacing**: `--sisi: clamp(24px, 7vw, 96px)`, padding vertikal section `88px` desktop (`64px` mobile).
- **Sudut Asimetris ("Speech-Bubble")**: Band krem `72px` (`44px` mobile), Banner CTA `64px 64px 64px 18px`, Kartu Pilar/Kutipan/Bento `40px 40px 40px 10px`, Artikel `36px 36px 36px 10px`, Navbar/tombol/chip `999px`.
- **Breakpoin & Aksesibilitas**: `<= 1180px` mobile hamburger drawer, `<= 960px` 1-kolom & deaktivasi animasi berat, penuh mendukung `@media (prefers-reduced-motion: reduce)` dan `:focus-visible`.
