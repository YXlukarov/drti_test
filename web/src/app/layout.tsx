import localFont from "next/font/local";
import type { Metadata } from "next";
import "./globals.css";

import type { CSSProperties } from "react";

import { withBasePath } from "@/lib/site";

const drtiDisplay = localFont({
  src: [
    {
      path: "../../public/fonts/arial-narrow-regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/arial-narrow-bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-drti-display",
  display: "swap",
});

const textureVars = {
  "--noise": `url("${withBasePath("/textures/obsidian-scale.svg")}")`,
  "--halo": `url("${withBasePath("/textures/blood-halo.svg")}")`,
  "--crack": `url("${withBasePath("/textures/gold-crack.svg")}")`,
  "--world-tree": `url("${withBasePath("/textures/world-tree-lineart.png")}")`,
} as CSSProperties;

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
      <body className={`${drtiDisplay.variable} min-h-full`} style={textureVars}>
        {children}
      </body>
    </html>
  );
}
