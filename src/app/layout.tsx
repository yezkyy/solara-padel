import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://solarapadel.id"),
  title: "Solara Padel — Kuasai Setiap Pukulan | Klub Padel Premium",
  description:
    "Temukan pengalaman bermain padel yang lebih seru di Solara Padel—tempat untuk berlatih, berkompetisi, dan bertemu komunitas baru.",
  icons: {
    icon: "/logo/solara-icon.png",
    shortcut: "/logo/solara-icon.png",
    apple: "/logo/solara-icon.png",
  },
  openGraph: {
    title: "Solara Padel — Kuasai Setiap Pukulan",
    description:
      "Klub olahraga padel modern dengan fasilitas berstandar turnamen internasional, program latihan profesional, dan komunitas yang inklusif.",
    url: "https://solarapadel.id",
    siteName: "Solara Padel",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/images/hero/solara-hero-desktop.jpg",
        width: 1200,
        height: 675,
        alt: "Solara Padel Club Arena",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans selection:bg-[#6e1f35] selection:text-white">
        {children}
      </body>
    </html>
  );
}
