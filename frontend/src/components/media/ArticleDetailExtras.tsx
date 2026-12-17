"use client";

import React, { useEffect, useState } from "react";

export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 z-[100] h-1.5 w-full bg-brand-ink/15"
      role="progressbar"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Progres membaca artikel"
    >
      <div
        className="h-full bg-brand-accent transition-[width] duration-100"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function ShareArticleBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== "undefined" ? window.location.href : "https://ipmjateng.or.id";
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
    }
  };

  const channels = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}` },
    { label: "X / Twitter", href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}` },
    { label: "Telegram", href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
  ];

  return (
    <div className="my-10 rounded-[32px] border-2 border-brand-ink bg-brand-surface p-6">
      <div className="mb-3 text-[14px] font-extrabold text-brand-ink">
        📤 Kirim ke temanmu biar makin ramai diskusinya:
      </div>
      <div className="flex flex-wrap gap-2.5">
        {channels.map((ch) => (
          <a
            key={ch.label}
            href={ch.href}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border-2 border-brand-ink bg-white px-4 py-1.5 text-[13px] font-extrabold text-brand-ink shadow-[0_3px_0_var(--brand-ink)] transition hover:-translate-y-0.5 hover:bg-brand-accent"
          >
            {ch.label}
          </a>
        ))}
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-full border-2 border-brand-ink bg-brand-accent px-4 py-1.5 text-[13px] font-extrabold text-brand-ink shadow-[0_3px_0_var(--brand-ink)] transition hover:-translate-y-0.5"
        >
          {copied ? "✓ Tautan Tersalin!" : "🔗 Salin Tautan"}
        </button>
      </div>
    </div>
  );
}
