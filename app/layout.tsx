import type { Metadata } from "next";
import { Inter, Noto_Sans_KR } from "next/font/google"; // Fixed import
import "./globals.css";
import clsx from "clsx";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-noto",
  preload: false,
});

export const metadata: Metadata = {
  title: "Sol-ui-Nun | 솔의눈",
  description: "머리가 맑아지는 윗공기, 솔의눈. 자연을 담은 프리미엄 음료.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={clsx(inter.variable, notoSansKr.className, "bg-party-pink text-white antialiased")}>
        {children}
      </body>
    </html>
  );
}
