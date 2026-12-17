import type { Metadata } from "next";
import { Bebas_Neue, Big_Shoulders_Display, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

const bigShoulders = Big_Shoulders_Display({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-big-shoulders",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PW IPM Jawa Tengah — Ekosistem Digital Pelajar Berkemajuan",
    template: "%s | PW IPM Jawa Tengah",
  },
  description:
    "Portal resmi dan ekosistem digital Pimpinan Wilayah Ikatan Pelajar Muhammadiyah Provinsi Jawa Tengah — informasi organisasi, subwebsite bidang, publikasi, agenda, galeri, pustaka digital, dan transparansi KPI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${bebasNeue.variable} ${bigShoulders.variable}`}
    >
      <body>
        <a href="#konten-utama" className="skip-link">
          Langsung ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
