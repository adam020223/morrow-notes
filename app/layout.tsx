import type { Metadata } from "next";
import { headers } from "next/headers";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  variable: "--font-display-loaded",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const interfaceFont = DM_Sans({
  variable: "--font-interface-loaded",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const socialImage = new URL("/og.png", origin).toString();

  return {
    title: {
      default: "Morrow Notes | 문장을 모으는 에디토리얼 블로그",
      template: "%s | Morrow Notes",
    },
    description:
      "백 편의 포스트와 열 명의 필자를 따라 읽는 로맨틱 에디토리얼 블로그입니다.",
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      title: "Morrow Notes",
      description: "읽고, 머물고, 다시 생각하는 문장들",
      type: "website",
      locale: "ko_KR",
      images: [{ url: socialImage, width: 1732, height: 909, alt: "Morrow Notes" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Morrow Notes",
      description: "읽고, 머물고, 다시 생각하는 문장들",
      images: [socialImage],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${displayFont.variable} ${interfaceFont.variable}`}>
        <a className="skip-link" href="#main-content">
          본문으로 건너뛰기
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
