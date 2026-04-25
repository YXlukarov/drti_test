import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DRTI | 卡塞尔学院人格档案测试",
  description: "面向《龙族》读者的 DRTI 人格测试与学院秘档海报生成器。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
