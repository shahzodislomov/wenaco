import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const sans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wenaco — Shahzod Islomov | Full-Stack Engineer & Penetration Tester",
  description:
    "Portfolio of Shahzod Islomov (@wenaco): Full-stack engineering, WebGL experiences, Bug Hunter (NASA VDP, BorgWarner VDP), CPTS/CJCA/CSF/CRTA certifications, and CTF achievements with HolyElite & movrax60.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
