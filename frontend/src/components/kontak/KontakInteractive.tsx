"use client";

import React, { useState } from "react";
import type { OrganizationProfile } from "@/types/domain";

const TOPICS = ["Kolaborasi Program", "Undangan Kegiatan", "Media & Publikasi", "Pertanyaan Umum"];

export function KontakInteractive({ contact }: { contact: OrganizationProfile["contact"] }) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      setCopiedKey(key);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const channels = [
    {
      key: "alamat",
      emoji: "📍",
      title: "SEKRETARIAT WILAYAH",
      value: `${contact.address}, ${contact.city}`,
      copyText: `${contact.address}, ${contact.city}`,
    },
    {
      key: "email",
      emoji: "✉️",
      title: "EMAIL RESMI",
      value: contact.email,
      copyText: contact.email,
    },
    {
      key: "wa",
      emoji: "💬",
      title: "WHATSAPP SEKRETARIAT",
      value: contact.whatsappDisplay,
      copyText: contact.whatsappDisplay,
    },
    {
      key: "jam",
      emoji: "🕒",
      title: "JAM LAYANAN",
      value: contact.officeHours,
      copyText: contact.officeHours,
    },
  ];

  return (
    <section className="gz-sek pt-4">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.15fr]">
        {/* Left Green-Gradient Neo-Brutalist Channel Cards */}
        <div className="flex flex-col gap-4">
          {channels.map((ch) => (
            <div
              key={ch.key}
              className="flex items-start justify-between gap-4 rounded-[30px_30px_30px_10px] border-2 border-[#114E0E] bg-gradient-to-br from-[#1C6B16] to-[#114E0E] p-5 text-white shadow-[6px_6px_0_#F6BE07]"
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#114E0E] bg-[#F6BE07] text-xl">
                  {ch.emoji}
                </span>
                <div>
                  <div
                    className="text-[22px] leading-none text-[#F6BE07]"
                    style={{ fontFamily: "var(--font-judul)" }}
                  >
                    {ch.title}
                  </div>
                  <div className="mt-1 text-[14px] leading-snug font-semibold text-white/90">
                    {ch.value}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => copyValue(ch.key, ch.copyText)}
                className="shrink-0 rounded-full border-2 border-[#114E0E] bg-white px-3 py-1 text-[12px] font-extrabold text-[#114E0E] hover:bg-[#F6BE07]"
              >
                {copiedKey === ch.key ? "✓ Salin" : "Salin"}
              </button>
            </div>
          ))}
        </div>

        {/* Right Big White Neo-Brutalist Message Form Card */}
        <div className="gz-card-neo-kuning p-7 sm:p-9">
          <h2 className="gz-h">KIRIM PESAN LANGSUNG</h2>
          <p className="mt-2 text-[14.5px] font-semibold text-[#114E0E]/80">
            Isi form singkat ini untuk keperluan surat-menyurat awal, kemitraan, atau pertanyaan
            lintas bidang.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-[28px] border-2 border-[#114E0E] bg-[#E4F3CF] p-6 text-center">
              <div className="text-4xl">🎉</div>
              <h3
                className="mt-2 mb-1 text-[34px] font-normal text-[#114E0E]"
                style={{ fontFamily: "var(--font-judul)" }}
              >
                PESANMU BERHASIL DICATAT!
              </h3>
              <p className="text-[14.5px] font-semibold text-[#114E0E]/85">
                Terima kasih, <strong>{name}</strong>. Tim Sekretariat PW IPM Jawa Tengah akan
                segera menindaklanjuti topik <strong>{topic}</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setOrigin("");
                  setEmail("");
                  setMessage("");
                }}
                className="gz-tbl kecil mt-4"
              >
                Kirim Pesan Lain
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <div className="mb-2 text-[13px] font-extrabold text-[#114E0E]">Pilih Topik:</div>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={`rounded-full border-2 border-[#114E0E] px-3.5 py-1.5 text-[12.5px] font-extrabold transition ${
                        topic === t
                          ? "bg-[#388204] text-white"
                          : "bg-[#F3F9E8] text-[#114E0E] hover:bg-[#E4F3CF]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-extrabold text-[#114E0E]">
                    Nama Lengkap *
                  </span>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Ahmad Fauzan"
                    className="w-full rounded-full border-2 border-[#114E0E] bg-[#F3F9E8]/60 px-4 py-2.5 text-[14px] font-semibold text-[#114E0E]"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-extrabold text-[#114E0E]">
                    Asal PD / Sekolah / Instansi
                  </span>
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="Contoh: PD IPM Kota Semarang"
                    className="w-full rounded-full border-2 border-[#114E0E] bg-[#F3F9E8]/60 px-4 py-2.5 text-[14px] font-semibold text-[#114E0E]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-[13px] font-extrabold text-[#114E0E]">
                  Email atau Nomor WhatsApp *
                </span>
                <input
                  required
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com / 0812xxxx"
                  className="w-full rounded-full border-2 border-[#114E0E] bg-[#F3F9E8]/60 px-4 py-2.5 text-[14px] font-semibold text-[#114E0E]"
                />
              </label>

              <label className="block">
                <div className="mb-1.5 flex items-center justify-between text-[13px] font-extrabold text-[#114E0E]">
                  <span>Isi Pesan *</span>
                  <span className="text-[12px] text-[#388204]">{message.length} / 2000</span>
                </div>
                <textarea
                  required
                  maxLength={2000}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan keperluan atau ide kolaborasimu dengan PW IPM Jawa Tengah..."
                  className="w-full rounded-[24px] border-2 border-[#114E0E] bg-[#F3F9E8]/60 p-4 text-[14px] font-semibold text-[#114E0E]"
                />
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E4F3CF]">
                  <div
                    className="h-full bg-[#5CAF04] transition-all"
                    style={{ width: `${Math.min(100, (message.length / 2000) * 100)}%` }}
                  />
                </div>
              </label>

              <button type="submit" className="gz-tbl w-full sm:w-auto">
                Kirim Pesan Sekarang →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
