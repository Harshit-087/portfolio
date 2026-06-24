import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import PortfolioShell from "@/components/layout/PortfolioShell";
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
  title: "Harsh | 3D Interactive Portfolio",
  description: "Interactive 3D portfolio built with React Three Fiber, GSAP, and Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full text-foreground">
        <PortfolioShell>{children}</PortfolioShell>
      </body>
    </html>
  );
}
