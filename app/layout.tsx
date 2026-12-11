import type { Metadata } from "next";
import { Arimo } from "next/font/google";
import "./globals.css";

const arimo = Arimo({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-arimo", display: "swap" });

export const metadata: Metadata = {
  title: "The Indian Fine Arts Society | Since 1932",
  description: "Preserving the legacy of Indian classical music, dance and culture since 1932. Home of the Annual Music Festival, Chennai.",
  icons: { icon: "/m/p-logo-final.webp" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={arimo.variable}>
      <body>{children}</body>
    </html>
  );
}
