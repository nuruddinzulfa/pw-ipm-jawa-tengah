# Website Ekosistem Digital PW IPM Jawa Tengah

Platform digital resmi **Pimpinan Wilayah Ikatan Pelajar Muhammadiyah (PW IPM) Provinsi Jawa Tengah** berbasis arsitektur **Shared Platform**: satu aplikasi frontend **Next.js** dan satu backend **Laravel Modular Monolith + MySQL** yang melayani website utama PW, subwebsite masing-masing bidang (`[bidang].ipmjateng.or.id` + fallback `/bidang/[slug]`), serta dashboard administrasi terpusat.

## Struktur Proyek

```text
├── docs/          # Dokumentasi konsolidasi (Design System & Physical ERD + API Contract)
├── frontend/      # Next.js App Router + React + TypeScript + Tailwind CSS (Tahap 1)
└── backend/       # Laravel Modular Monolith + MySQL + Sanctum (Tahap 2)
```

## Fitur Tahap 1 (Frontend Next.js)

- **Website Utama PW IPM Jawa Tengah**: Beranda 10 section (Hero interaktif iPhone chat, Dual Marquee, Sambutan Ketum 3D card, 4 Pilar Arah Gerak, Bento Berita, Tiket Agenda, KPI Publik, Editorial List, Galeri Mozaik, Banner CTA, Footer 3 Gelombang), `/profil`, `/struktur`, `/media` & detail artikel, `/agenda`, `/galeri`, `/kpi`, `/pustaka`, dan `/kontak`.
- **Multi-Website Bidang (`Shared Platform`)**:
  - Resolusi subdomain otomatis lewat `frontend/src/middleware.ts` (`ti.localhost:3000`, `kaderisasi.localhost:3000`, `pip.localhost:3000`) maupun fallback `/bidang/[slug]`.
  - Mendukung status aktivasi subwebsite `active`, `draft`, dan `inactive`.

## Menjalankan Secara Lokal

```bash
cd frontend
npm install
npm run dev
```

Buka `http://localhost:3000` untuk portal utama, atau `http://localhost:3000/bidang/ti` (maupun `http://ti.localhost:3000`) untuk subwebsite Bidang TI.

## Dokumentasi Teknis

- [Design System Specification](docs/DESIGN_SYSTEM.md)
- [Physical ERD (28 Tabel) & REST API Contract](docs/PHYSICAL_ERD_AND_API_CONTRACT.md)
