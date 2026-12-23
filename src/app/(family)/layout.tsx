import type { Metadata, Viewport } from "next";
import "./family.css";

export const metadata: Metadata = {
  title: "Family",
  description:
    "Family is a beautiful self-custody Ethereum wallet designed to make crypto easy for everyone.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function FamilyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
