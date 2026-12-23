import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import { landingMetadata } from "@/components/school/Landing";
import "@/components/school/school.css";
import "@/components/school/sections.css";
import { en } from "@/content/en";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz"],
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = landingMetadata(en);

export const viewport: Viewport = {
  themeColor: "#fcf9f7",
};

export default function EnglishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang={en.locale}
      dir={en.dir}
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
