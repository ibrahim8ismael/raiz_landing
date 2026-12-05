import type { Metadata, Viewport } from "next";
import { Cairo, Inter } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://raizlearn.com"),
  title: "رايز كولدج — منصة تدريس كاملة للمحاضر المستقل",
  description:
    "الفيديو والامتحانات والدفع ومتابعة الطلاب في مكان واحد باسمك. طلابك بيدفعوا ويتسجلوا لوحدهم، ومحاضرتك بتتحول لامتحان.",
  openGraph: {
    title: "رايز كولدج — منصة تدريس كاملة للمحاضر المستقل",
    description: "الفيديو والامتحانات والدفع ومتابعة الطلاب في مكان واحد باسمك.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    type: "website",
    locale: "ar_EG",
  },
};

export const viewport: Viewport = {
  themeColor: "#070d14",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Enables entrance animations only when scripts run; content stays visible otherwise */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');try{if(localStorage.getItem('raiz-lang')==='en'){var d=document.documentElement;d.lang='en';d.dir='ltr'}}catch(e){}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
