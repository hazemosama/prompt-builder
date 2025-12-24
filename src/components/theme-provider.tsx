"use client";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

export default function AppThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="theme">
      {children}
    </ThemeProvider>
  );
}
