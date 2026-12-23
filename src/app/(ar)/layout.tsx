import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Zain } from "next/font/google";
import { landingMetadata } from "@/components/school/Landing";
import "@/components/school/school.css";
import "@/components/school/sections.css";
import { ar } from "@/content/ar";

const display = Zain({
  variable: "--font-display",
  subsets: ["arabic", "latin"],
  weight: "800",
});

const body = IBM_Plex_Sans_Arabic({
  variable: "--font-body",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = landingMetadata(ar);

export const viewport: Viewport = {
  themeColor: "#fcf9f7",
};

export default function ArabicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang={ar.locale}
      dir={ar.dir}
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
