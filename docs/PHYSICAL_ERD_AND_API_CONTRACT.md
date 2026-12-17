# Physical ERD (28 Tabel) & REST API Contract v2.0 — PW IPM Jawa Tengah

Dokumen ini mengonsolidasikan **SAD v0.2**, **SRS v0.2**, **PRD v1.0**, **Use Case & User Flow v1.0**, dan **Logical ERD v1.0** menjadi kontrak teknis tunggal untuk implementasi **Frontend Next.js (Tahap 1)** dan **Backend Laravel 11/12 Modular Monolith + MySQL 8.4 (Tahap 2)**.

---

## 1. Keputusan Arsitektur Terkunci

| Komponen | Keputusan Final | Catatan |
|---|---|---|
| Frontend | Next.js (App Router, TypeScript, Tailwind CSS) | Satu aplikasi melayani Website Utama, Subwebsite Bidang, dan Dashboard Admin |
| Multi-Website Routing | Subdomain `[slug].ipmjateng.or.id` + Fallback `/bidang/[slug]` | Diatur lewat `middleware.ts` tanpa duplikasi proyek frontend |
| Backend | Laravel 11/12 (PHP 8.3) — Modular Monolith | Modul terpisah di `app/Modules/*` |
| Database & ORM | MySQL 8.4 + Eloquent ORM | Prisma tidak digunakan |
| Autentikasi Admin | Laravel Sanctum + Next.js BFF HttpOnly Cookie Proxy | Token tersimpan aman di cookie HttpOnly; bebas isu cross-subdomain & XSS |
| Penyimpanan Media | Abstraksi Laravel Filesystem Disk (`local` → `s3`/`r2` ready) | File `kpi_evidence` disimpan di disk privat & hanya dilayani controller terotorisasi |

---

## 2. Penyempurnaan Skema Database Fisik (28 Tabel)

Perubahan krusial dari Logical ERD v1.0 (26 tabel → 28 tabel):
1. **`department_programs` (NEW)** — mendukung *Program Kerja Bidang* (`Charter 2.1.B`, `SRS FR-DEP-04`, `UI/UX Spec 3.2 & 5.6`).
2. **`digital_libraries` (NEW)** — mendukung *Pustaka Digital* (`UI/UX Spec 3.1`, `PRD PR-18`).
3. **`organization_profiles` (EXTENDED)** — menambahkan `hero_tagline`, `hero_title_line1`, `hero_title_line2`, `hero_description`, `chairman_name`, `chairman_position`, `chairman_period_label`, `chairman_photo_media_id`, `chairman_greeting`, `chairman_quote`, `chairman_values_json`, `chairman_closing`, dan `movement_pillars_json` agar seluruh beranda CMS-ready.
4. **`department_sites` (EXTENDED)** — mengubah `is_active` menjadi `status ENUM('draft', 'active', 'inactive') DEFAULT 'draft'` (sesuai `SRS 2.3`) plus `tagline`, `hero_title`, `hero_description`, `banner_media_id`, `accent_color`.
5. **`publications` (HARDENED)** — menambahkan stored generated column `scope_key BIGINT UNSIGNED GENERATED ALWAYS AS (COALESCE(department_id, 0)) STORED` dengan `UNIQUE KEY uq_publications_scope_slug (scope_key, slug)` untuk mengatasi perilaku MySQL yang mengizinkan duplikat `NULL` pada composite unique key.

### Daftar Lengkap 28 Tabel
1. **User & Access (4):** `roles`, `permissions`, `role_permissions`, `users`
2. **Organisasi & Bidang (7):** `organization_profiles`, `departments`, `department_sites`, `organization_periods`, `organization_members`, `department_members`, `department_programs`
3. **Publikasi (2):** `publication_categories`, `publications`
4. **Agenda (1):** `agendas`
5. **Galeri, Media & Pustaka (4):** `media_assets`, `galleries`, `media_attachments`, `digital_libraries`
6. **KPI Fleksibel (7):** `kpi_periods`, `kpi_indicators`, `kpi_submissions`, `kpi_values`, `kpi_evidence`, `kpi_verifications`, `kpi_visibility_requests`
7. **Audit & Konfigurasi (3):** `audit_logs`, `system_settings`, `navigation_menus`

---

## 3. Aturan Bisnis & Integritas Data (BR-01 s.d. BR-17)

- **Isolasi Bidang (`BR-02`, `BR-03`)**: Setiap request admin terautentikasi diperiksa melalui `DepartmentScopeMiddleware` dan Laravel Policy. Department Admin hanya dapat membaca/mengubah record dengan `department_id === auth()->user()->department_id`.
- **Direct Publishing (`BR-04`, `BR-05`)**: Department Admin dapat langsung mengubah status publikasi/agenda/galeri bidangnya ke `published` atau `unpublished` tanpa persetujuan Super Admin.
- **Aturan Hapus Permanen (`BR-06`, `BR-07`, `BR-08`)**:
  - Publikasi berstatus `published`/`unpublished`: **hanya Super Admin** yang dapat menghapus permanen. Department Admin hanya bisa *unpublish* atau menghapus permanen `draft` bidangnya.
  - Agenda & Galeri: Department Admin dapat menghapus permanen milik bidangnya; Super Admin lintas bidang.
  - Relasi `media_assets`: Penghapusan fisik file ditolak apabila `media_asset_id` masih direferensikan entitas lain.
- **Soft Deactivation Akun (`BR-10`)**: Akun admin tidak pernah dihapus permanen; dinonaktifkan melalui `users.is_active = false` agar jejak `created_by` & `audit_logs` tetap utuh.
- **KPI Publik & Bukti Privat (`BR-11`, `BR-12`, `BR-13`)**:
  - Verifikasi (`kpi_verifications.decision = 'approved'`) **terpisah** dari persetujuan visibilitas publik (`kpi_visibility_requests.decision = 'approved'`).
  - Endpoint publik hanya mengembalikan KPI dengan `status = 'approved'` AND `is_public = true`.
  - File `kpi_evidence` selalu berstatus `visibility = 'private'` dan tidak pernah terekspos ke endpoint publik.
- **Audit Log (`BR-16`)**: Append-only dari level aplikasi; dashboard Super Admin hanya menyediakan operasi `GET` (baca & cari).

---

## 4. Kontrak REST API (`/api/v1`)

Format respons standar:
```json
{
  "success": true,
  "data": {},
  "meta": { "page": 1, "per_page": 12, "total": 42, "last_page": 4 },
  "message": "OK"
}
```

### 4.1 Public Endpoints (Tanpa Login — Hanya Konten `published` / `approved & public`)
- `GET /api/v1/public/organization` — Profil lengkap PW, sambutan Ketum, 4 pilar, kontak, periode aktif.
- `GET /api/v1/public/organization/members?period_id=` — Daftar pengurus PW per periode.
- `GET /api/v1/public/departments` — Daftar bidang + status subwebsite (`draft | active | inactive`) untuk mega-menu navbar.
- `GET /api/v1/public/departments/{slug}` — Profil bidang, konfigurasi subsite, pengurus bidang, dan program kerja.
- `GET /api/v1/public/publications?q=&type=&category=&department=&page=` — Pencarian global lintas PW & bidang (selalu mengembalikan asal bidang, `BR-15`).
- `GET /api/v1/public/publications/{slug}` — Detail publikasi terbit + artikel terkait.
- `GET /api/v1/public/agendas?department=&status=&category=` — Agenda agregat PW & semua bidang (`BR-14`).
- `GET /api/v1/public/galleries?department=&category=` — Dokumentasi galeri terbit.
- `GET /api/v1/public/libraries?department=&category=&q=` — Repositori Pustaka Digital.
- `GET /api/v1/public/kpi?period_id=&department=` — Hanya KPI berstatus `approved` dan `public` (tanpa bukti privat).

### 4.2 Auth & Admin Endpoints (Sanctum + RBAC + Department Isolation)
- `POST /api/v1/auth/login` • `POST /api/v1/auth/logout` • `GET /api/v1/auth/me`
- `GET /api/v1/admin/dashboard` — Ringkasan lintas platform (Super Admin) atau bidang sendiri (Department Admin).
- `CRUD /api/v1/admin/users` + `PATCH /api/v1/admin/users/{id}/toggle-active` *(Super Admin only)*
- `CRUD /api/v1/admin/departments` + `PATCH /api/v1/admin/departments/{id}/site-status` *(Super Admin; Dept Admin hanya update profil/struktur bidang sendiri)*
- `PUT /api/v1/admin/organization` *(Super Admin only)*
- `CRUD /api/v1/admin/publications` + `PATCH /publish` + `PATCH /unpublish` + `DELETE /force` *(Force delete Super Admin only)*
- `CRUD /api/v1/admin/agendas` • `CRUD /api/v1/admin/galleries` • `CRUD /api/v1/admin/programs` • `CRUD /api/v1/admin/libraries`
- `CRUD /api/v1/admin/kpi/periods` & `/indicators` *(Super Admin)*
- `CRUD /api/v1/admin/kpi/submissions` + `POST /evidence` + `POST /submit` + `POST /verify` + `POST /visibility-request` + `PATCH /visibility-decision`
- `GET /api/v1/admin/kpi/evidence/{id}/download` *(Authorized private file streaming)*
- `GET /api/v1/admin/audit-logs?actor=&module=&action=&from=&to=` *(Super Admin read/search only)*
