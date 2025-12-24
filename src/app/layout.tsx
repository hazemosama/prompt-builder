import type { Metadata } from "next";
import AppThemeProvider from "@/components/theme-provider";
import { PromptProvider } from "@/context/prompt";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Prompt Builder — Build‑Ready Prompts for Your Website Idea",
  description:
    "Write a rough website idea and get a structured, build-ready prompt with pages, copy, and CTAs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <AppThemeProvider>
          <PromptProvider>{children}</PromptProvider>
        </AppThemeProvider>
      </body>
    </html>
  );
}
