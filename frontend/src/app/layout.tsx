import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "كشافة الإمام المهدي – فوج العماد حورتعلا",
  description: "الموقع الرسمي لفوج العماد حورتعلا - كشافة الإمام المهدي (عج)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
