import Link from "next/link";
import React from "react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="gz-card-neo-kuning max-w-[540px] p-10 text-center">
        <span className="gz-stiker mb-4 inline-flex">404 • NYASAR NIH</span>
        <h1
          className="m-0 text-[clamp(44px,8vw,78px)] leading-none font-normal text-[#114E0E]"
          style={{ fontFamily: "var(--font-judul)" }}
        >
          HALAMAN TIDAK DITEMUKAN
        </h1>
        <p className="mt-4 text-[15px] font-semibold text-[#114E0E]/85">
          Halaman yang kamu cari mungkin belum tersedia, sudah diarsipkan, atau alamatnya keliru.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="gz-tbl">
            ← Kembali ke Beranda
          </Link>
          <Link href="/media" className="gz-tbl putih">
            Cari Publikasi
          </Link>
        </div>
      </div>
    </div>
  );
}
