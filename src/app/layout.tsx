import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "English Starter — Học Tiếng Anh Cho Người Mới Bắt Đầu",
  description:
    "Học từ vựng qua flashcard có phát âm chuẩn, tổng hợp ngữ pháp cơ bản A1-A2 và luyện bài tập trắc nghiệm miễn phí.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
          English Starter — Lộ trình A1–A2 miễn phí • Tiến độ học được lưu ngay trên trình duyệt của bạn
        </footer>
      </body>
    </html>
  );
}
