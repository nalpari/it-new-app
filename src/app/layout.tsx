import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TECH PULSE | IT News",
  description: "최신 IT 뉴스와 기술 트렌드",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="noise-overlay">
        {children}
      </body>
    </html>
  );
}
