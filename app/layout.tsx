import type { Metadata } from "next";
import { Ma_Shan_Zheng, Zhi_Mang_Xing, Noto_Serif_SC } from "next/font/google";

const maShanZheng = Ma_Shan_Zheng({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ma-shan-zheng",
  display: "swap",
});

const zhiMangXing = Zhi_Mang_Xing({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-zhi-mang-xing",
  display: "swap",
});

const notoSerifSC = Noto_Serif_SC({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-noto-serif-sc",
  display: "swap",
});

export const metadata: Metadata = {
  title: "我们的时光·Valentine Memory Book",
  description: "那些细节，我都记得",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${maShanZheng.variable} ${zhiMangXing.variable} ${notoSerifSC.variable} font-serif antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
