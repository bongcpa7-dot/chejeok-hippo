import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "쾌적하마 | 에어컨 청소 전문 대행 서비스",
  description:
    "가정부터 빌딩까지, 에어컨 완전 분해 청소 전문 서비스. B2C·B2B 모두 검증된 전문가가 방문합니다. 무료 견적 상담.",
  keywords:
    "에어컨 청소, 에어컨 분해 청소, 에어컨 청소 업체, 사무실 에어컨 청소, 가정용 에어컨 청소, 쾌적하마",
  openGraph: {
    title: "쾌적하마 | 에어컨 청소 전문 대행 서비스",
    description:
      "가정부터 빌딩까지, 에어컨 완전 분해 청소. 무료 견적 상담 받으세요.",
    type: "website",
    locale: "ko_KR",
    siteName: "쾌적하마",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
