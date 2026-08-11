import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ThreadDay — 대화로 완성하는 하루",
  description: "자연어 일정과 할 일을 한 번에 정리하는 개인 생산성 앱",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "ThreadDay", statusBarStyle: "default" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#fffaf0" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ko"><body>{children}</body></html>; }
