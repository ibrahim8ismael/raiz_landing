import type { Metadata, Viewport } from "next";
import "./craft.css";

export const metadata: Metadata = {
  title: "Craft — Productivity App for Notes, Tasks, and Docs",
};

export const viewport: Viewport = {
  themeColor: "#fcf9f7",
};

export default function CraftLayout({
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
