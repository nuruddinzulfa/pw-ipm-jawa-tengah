# Design System Specification v2.0 — Ekosistem Digital PW IPM Jawa Tengah

Dokumen ini mengonsolidasikan **UI/UX Design Specification v1.0** dengan hasil audit visual, DOM, dan *computed CSS* terukur 1:1 dari website referensi resmi [`https://ipmlamongan.my.id/`](https://ipmlamongan.my.id/).

---

## 1. Identitas Visual & Palet Warna Terukur

Seluruh warna didefinisikan sebagai CSS Custom Properties pada `frontend/src/styles/tokens.css` dan disinkronkan dengan Tailwind CSS v4.

| CSS Token | HEX / Nilai | Kontras & Peran |
|---|---|---|
| `--hijau` | `#5CAF04` | Hijau primer cerah: tombol primer, tag eyebrow hero, bubble chat keluar, aksen gelombang |
| `--hijau-aa` | `#388204` | Hijau WCAG AA (≥4.5:1 terhadap `#FFFFFF`): pill navbar aktif, tombol hamburger mobile, sublabel dropdown |
| `--hijau-tua` | `#114E0E` | Hijau hutan gelap: seluruh teks utama, border neo-brutalist `2px–3px`, offset shadows, banner gelap, badan footer |
| `--kuning` | `#F6BE07` | Amber/kuning energik: tombol CTA, stiker miring, garis bergelombang H2, highlight `<mark>`, hard offset shadow |
| `--putih` | `#FFFFFF` | Latar kanvas utama & permukaan kartu |
| `--krem` | `#F3F9E8` | Pita section *rounded* (`border-radius: 72px` desktop / `44px` mobile) & akordeon submenu mobile |
| `--hijau-muda` | `#E4F3CF` | Hijau pistachio lembut: pill badge, lingkaran nomor pilar, lingkaran ikon emoji, item dropdown aktif |
| `--garis` | `#CFE5B4` | Garis sage halus: border chip ringkas hero & dot pasif dropdown |
| `--kuning-muda` | `#FFF3C4` | Kuning mentega lembut: latar featured card berita/artikel |
| `--hijau-hover` | `#4F9C03` | State hover tombol hijau utama |
| `--bayangan-kuning` | `#C99A00` | Bibir bawah tombol CTA kuning (`0 3px 0 #C99A00`) |
| `--layar-hp` | `#F1F8E7` | Kanvas layar chat di dalam mockup iPhone hero |

### Gradien & Tekstur Khas
- **Graph-Paper Body Canvas**: `90px × 90px` grid garis `rgba(17, 78, 14, 0.05)` di atas `#FFFFFF`.
- **Footer Dot Matrix**: `22px × 22px` radial dot `rgba(255, 255, 255, 0.07)` di atas `#114E0E`.
- **Hero H1 Baris 1**: `linear-gradient(180deg, #5CAF04, #3D9606)` dengan `background-clip: text`.
- **Hero H1 Baris 2**: `linear-gradient(180deg, #2F8208, #114E0E)` dengan `background-clip: text`.
- **Dark Surface**: `linear-gradient(150deg, #114E0E, #1C6B16)` untuk kotak kutipan sambutan & banner CTA bawah.
- **Footer Heading Gold**: `linear-gradient(180deg, #FFE98A 0%, #F6BE07 52%, #E3A400 100%)`.

---

## 2. Tipografi

| Token / Peran | Font Family | Skala Desktop (1440px) | Weight | Line Height |
|---|---|---|---|---|
| `--font-display` (Hero H1 & Nameplate 3D) | `Big Shoulders Display` (padanan Google Fonts bebas lisensi untuk proporsi *ultra-condensed* `Heading Now 26`) | `min(12.3vw, 224px)` (mobile `26vw`) | `900` | `0.9` |
| `--font-judul` (H2, H3, Kartu, Footer) | `Bebas Neue` | H2 `clamp(36px, 5vw, 62px)` • H3 `30px–54px` • CTA H2 `clamp(44px, 7vw, 100px)` | `400` | `0.92–1.02` |
| `--font-isi` (Body, UI, Form, Nav) | `Inter` | Body `16px` • Lead `18–20px` • Nav `14.5px` • Badge/Meta `12–13px` | `400 / 600 / 700` | `1.5–1.7` |

Setiap heading H2 section membawa motif **garis kuning bergelombang** (`width: 92px; height: 12px; stroke: #F6BE07; stroke-width: 4`).

---

## 3. Sudut Asimetris ("Speech-Bubble") & Neo-Brutalist Elevation

- **Container horizontal**: `--sisi: clamp(24px, 7vw, 96px)` (`~1248px` lebar isi pada layar `1440px`).
- **Padding section vertikal**: `88px` desktop, `64px` mobile (`<=600px`).
- **Radius khas**:
  - Pita krem (`.gz-krem`): `72px` (`44px` mobile).
  - Banner CTA gelap (`.gz-kontak`): `64px 64px 64px 18px`.
  - Kartu Pilar / Kutipan / Bento Berita: `40px 40px 40px 10px` (kartu genap berselang `40px 40px 10px 40px`).
  - Kartu Artikel Editorial: `36px 36px 36px 10px`.
  - Kartu Nilai / Galeri: `26px 26px 26px 8px` / `30px 30px 8px 30px`.
  - Navbar, tombol, chip, filter: `999px`.
- **Elevasi**:
  - Tombol taktil (`.gz-tbl`): `border: 2px solid #114E0E; box-shadow: 0 5px 0 #114E0E` → hover `translateY(-2px)` (`0 7px 0`) → active `translateY(4px)` (`0 1px 0`).
  - Stiker miring (`.gz-stiker`): `border: 3px solid #114E0E; box-shadow: 4px 4px 0 #114E0E; transform: rotate(-8deg)`.
  - Hard offset shadow kuning: `8px 8px 0 #F6BE07` (kotak kutipan) & `9px 9px 0 #F6BE07` (3D trading card Ketum).
  - Ambient card shadow: `0 24px 40px -32px rgba(17, 78, 14, 0.5)`.

---

## 4. Breakpoint, Performa & Aksesibilitas

- `<= 1180px`: Navbar horizontal beralih ke tombol hamburger lingkaran `#388204` (`46×46px`) dengan floating rounded drawer + akordeon krem `#F3F9E8`.
- `<= 960px`: Grid Hero, Sambutan, Bento Berita, dan Banner CTA menjadi 1 kolom; Galeri mozaik menjadi 2 kolom; animasi latar kontinu dinonaktifkan (`animation: none`) untuk menjaga baterai dan FPS mobile.
- `<= 600px`: Hero H1 membungkus rapi 2 baris penuh; tombol CTA menumpuk penuh; thumbnail artikel pindah ke atas teks (`order: -1`).
- `@media (prefers-reduced-motion: reduce)`: Mematikan seluruh animasi gerak, parallax, dan gelombang secara penuh.
- Fokus keyboard (`:focus-visible`) memakai outline kontras tinggi `#114E0E` / `#F6BE07` pada seluruh kontrol interaktif.
