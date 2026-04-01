import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "受众画像生成器 | Audience AI",
  description: "输入产品信息，AI 自动生成精准投流受众画像，助力广告投放决策",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
