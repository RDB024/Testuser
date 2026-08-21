import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Niklass Clothing — Engineered for what's next",
  description: "A futuristic fashion concept by Niklass Clothing.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
