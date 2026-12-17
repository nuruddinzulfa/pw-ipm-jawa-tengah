import React from "react";

export function BrandEmblem({ size = 46, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* PW IPM Jawa Tengah Pen-Shield Emblem in Sogan Bata Surakarta & Gold */}
      <path
        d="M32 4L54 14V36C54 47.5 44.5 55.8 32 60C19.5 55.8 10 47.5 10 36V14L32 4Z"
        fill="var(--brand-accent)"
        stroke="var(--brand-ink)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 9.5L48.5 17V35.2C48.5 43.8 41.4 50.2 32 53.6C22.6 50.2 15.5 43.8 15.5 35.2V17L32 9.5Z"
        fill="var(--brand-primary)"
        stroke="var(--brand-ink)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Rising Sun Rays */}
      <circle cx="32" cy="27" r="7.5" fill="var(--brand-accent)" stroke="var(--brand-ink)" strokeWidth="2.2" />
      <path
        d="M32 14V17M22 18L24.5 20.5M42 18L39.5 20.5M19 27H22M42 27H45"
        stroke="var(--brand-highlight)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Open Book / Pen Nib */}
      <path
        d="M21 37.5C25 35.5 29 36.2 32 39C35 36.2 39 35.5 43 37.5V45.5C39 43.8 35 44.5 32 47C29 44.5 25 43.8 21 45.5V37.5Z"
        fill="#FFFFFF"
        stroke="var(--brand-ink)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M32 39V47" stroke="var(--brand-ink)" strokeWidth="2" />
    </svg>
  );
}

export function AsteriskBurst({
  size = 160,
  color = "var(--brand-accent)",
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M60 6L69 41L98 22L79 51L114 60L79 69L98 98L69 79L60 114L51 79L22 98L41 69L6 60L41 51L22 22L51 41L60 6Z"
        fill={color}
        stroke="var(--brand-ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
