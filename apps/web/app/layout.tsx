import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Universal Fullstack Boilerplate",
  description: "Production-ready Next.js + NestJS monorepo boilerplate",
  keywords: [
    "Next.js",
    "NestJS",
    "TypeScript",
    "Prisma",
    "PostgreSQL",
    "Tailwind",
  ],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Universal Fullstack Boilerplate",
    description: "Production-ready Next.js + NestJS monorepo boilerplate",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
