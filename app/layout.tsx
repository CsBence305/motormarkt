import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { SkipLink } from "@/components/home/skip-link";

import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "MotorMarkt – Találj magadra való autót",
  description:
    "Átlátható műszaki adatok, valós fotók és egyszerű tesztvezetés-foglalás egy helyen.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hu" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <SkipLink />
        <SiteHeader />
        <main id="tartalom">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
