import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YesScript — Платформа скриптов продаж, AI-агентов и обучения",
  description:
    "Авторская платформа Анны Есиковой: интерактивные скрипты продаж, AI-контроль качества звонков, книга «Разговор стоит денег» и обучающие программы.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="antialiased min-h-screen bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
