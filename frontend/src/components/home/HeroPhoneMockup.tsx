"use client";

import React, { useEffect, useState } from "react";
import { AsteriskBurst } from "@/components/shared/BrandEmblem";

interface ChatMessage {
  id: number;
  sender: "bot" | "user";
  text: string;
  reaction?: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 1,
    sender: "bot",
    text: "Halo sobat pelajar Jateng! 👋 Selamat datang di portal baru PW IPM Jawa Tengah.",
    reaction: "🧡",
  },
  {
    id: 2,
    sender: "user",
    text: "Keren banget! Subwebsite bidang & KPI publik udah bisa dicek di sini ya?",
    reaction: "🔥",
  },
  {
    id: 3,
    sender: "bot",
    text: "Udah dong! Pilih cepat di bawah buat langsung meluncur 👇",
  },
];

const QUICK_REPLIES = [
  {
    label: "Jelajahi Bidang",
    reply: "Asik! Bidang TI, Perkaderan & PIP sudah aktif — yuk cek arah gerak & subwebsite bidang di bawah 🚀",
    targetId: "arah-gerak",
  },
  {
    label: "Ada agenda apa?",
    reply: "Ada Rakorwil, Tech Camp, Taruna Melati III & Festival Literasi! Langsung scroll ke jadwal tiket ya 📅",
    targetId: "agenda",
  },
  {
    label: "Cek KPI Publik",
    reply: "Semua KPI yang sudah diverifikasi & disetujui publik bisa dipantau transparan di bagian KPI 📊",
    targetId: "kpi",
  },
];

export function HeroPhoneMockup() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [typing, setTyping] = useState(false);
  const [clockText, setClockText] = useState("09.41");
  const [bursts, setBursts] = useState<{ id: number; emoji: string; x: number; y: number }[]>([]);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      setClockText(`${hh}.${mm}`);
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const triggerReactionBurst = (emoji: string) => {
    const base = Date.now();
    const items = Array.from({ length: 7 }, (_, i) => ({
      id: base + i,
      emoji,
      x: 20 + i * 10 + ((i % 2) * 8 - 4),
      y: 45 + (i % 3) * 14,
    }));
    setBursts((prev) => [...prev, ...items]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => !items.some((it) => it.id === b.id)));
    }, 900);
  };

  const handleQuickReply = (item: (typeof QUICK_REPLIES)[number]) => {
    if (typing) return;
    const userMsg: ChatMessage = { id: Date.now(), sender: "user", text: item.label };
    setMessages((prev) => [...prev.slice(-3), userMsg]);
    setTyping(true);

    window.setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: "bot", text: item.reply, reaction: "✨" },
      ]);
      const target = document.getElementById(item.targetId);
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 420);
      }
    }, 650);
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[420px] items-center justify-center py-6">
      {/* Rotating 8-Point Yellow Starburst Behind Top-Left */}
      <AsteriskBurst
        size={172}
        className="animate-spin-slow pointer-events-none absolute -top-4 left-0 z-0 opacity-95"
      />

      {/* Surrounding Floating Neo-Brutalist Stickers & Pings */}
      <span className="gz-stiker absolute -top-1 left-0 z-20 sm:-left-6">NO CRINGE</span>
      <span className="gz-ping absolute -top-2 right-0 z-20 sm:-right-6">🌿 35 PD aktif</span>
      <span className="gz-stiker hijau absolute -bottom-3 left-0 z-20 sm:-left-7">GASKEUN</span>
      <span className="gz-ping absolute right-0 -bottom-2 z-20 sm:-right-5">#PelajarJateng</span>

      {/* Tilted iPhone 15-Style Interactive Frame */}
      <div className="gz-ip relative z-10">
        <div className="gz-ip-layar">
          {/* Top Status Bar + Dynamic Island */}
          <div className="flex items-center justify-between bg-brand-ink px-5 pt-3 pb-1.5 text-[11px] font-bold text-white">
            <span className="inline-flex items-center gap-1">
              <span>{clockText}</span>
              <span className="text-brand-accent">☀</span>
            </span>
            <span className="h-[18px] w-[72px] rounded-full bg-black" aria-hidden="true" />
            <span className="text-[10px] tracking-tighter">5G 100%</span>
          </div>

          {/* Dark Green Chat Header */}
          <div className="flex items-center gap-2.5 bg-brand-ink px-4 pt-1 pb-3 text-white">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-brand-ink bg-brand-accent font-extrabold text-brand-ink">
              I
            </span>
            <div className="leading-tight">
              <div className="text-[13.5px] font-bold">IPM Jawa Tengah</div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-brand-tint">
                <span className="inline-block h-2 w-2 rounded-full bg-brand-primary" />
                lagi online
              </div>
            </div>
          </div>

          {/* Scrollable Warm Message Feed */}
          <div className="relative flex flex-1 flex-col gap-2.5 overflow-y-auto p-3.5">
            {bursts.map((b) => (
              <span
                key={b.id}
                className="pointer-events-none absolute z-30 animate-bounce text-lg"
                style={{ left: `${b.x}%`, top: `${b.y}%` }}
              >
                {b.emoji}
              </span>
            ))}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`gz-gel ${msg.sender === "bot" ? "k" : "r"}`}
              >
                <span>{msg.text}</span>
                {msg.reaction && (
                  <button
                    type="button"
                    onClick={() => triggerReactionBurst(msg.reaction!)}
                    title="Klik untuk reaksi!"
                    className="ml-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full border border-brand-ink/20 bg-white/95 text-[12px] shadow-sm transition hover:scale-125"
                  >
                    {msg.reaction}
                  </button>
                )}
              </div>
            ))}

            {typing && (
              <div className="gz-gel k inline-flex items-center gap-1 py-2.5">
                <span className="h-2 w-2 animate-bounce rounded-full bg-brand-primary" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-brand-primary [animation-delay:0.15s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-brand-primary [animation-delay:0.3s]" />
              </div>
            )}
          </div>

          {/* Interactive Quick-Reply Pills */}
          <div className="border-t border-brand-border bg-white/90 p-2.5">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_REPLIES.map((qr) => (
                <button
                  key={qr.label}
                  type="button"
                  onClick={() => handleQuickReply(qr)}
                  className="rounded-full border-[1.5px] border-brand-ink bg-brand-highlight px-2.5 py-1 text-[11px] font-bold text-brand-ink shadow-[0_2px_0_var(--brand-ink)] transition hover:-translate-y-0.5 hover:bg-brand-accent"
                >
                  {qr.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
