import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MoncUp — CS2 Skin Upgrade",
  description: "Discover CS2 skins and explore the MoncUp upgrade simulator."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
