import type { Metadata, Viewport } from "next";
import { Marcellus } from "next/font/google";
import "./globals.css";

const logoFont = Marcellus({ weight: "400", subsets: ["latin"], variable: "--font-logo", display: "swap" });

export const metadata: Metadata = {
  title: "Life is Yoga | Kundalini Tantra Yoga by Master Ketut Arsana",
  description:
    "Kundalini Tantra Yoga by Master Ketut Arsana in Ubud, Bali. Yoga classes, meditation, sacred sound kirtan and retreats.",
  icons: { icon: "/img/logo-sm.png" },
};

export const viewport: Viewport = { themeColor: "#f6f0e6" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={logoFont.variable}>
      <body>{children}</body>
    </html>
  );
}
