import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/constants";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${SITE.name} - Bengkel Las & Konstruksi Besi Profesional`,
  description:
    "Spesialis pagar besi, kanopi, railing tangga, tralis, stainless steel, dan fabrikasi besi custom. Pengerjaan rapi, material berkualitas, harga kompetitif. Hubungi kami sekarang!",
  keywords: [
    "bengkel las",
    "pagar besi",
    "kanopi",
    "railing tangga",
    "tralis",
    "stainless steel",
    "fabrikasi besi",
    "las listrik",
    "konstruksi besi",
    "Raja Baja Bengkel Fusan",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    title: `${SITE.name} - Bengkel Las & Konstruksi Besi Profesional`,
    description:
      "Spesialis pagar besi, kanopi, railing, tralis, stainless steel, dan fabrikasi besi. Pengerjaan rapi, material berkualitas, harga kompetitif.",
    type: "website",
    locale: "id_ID",
    siteName: SITE.name,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full bg-brand-black text-white">{children}</body>
    </html>
  );
}
