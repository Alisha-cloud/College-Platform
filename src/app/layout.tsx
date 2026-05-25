import type { Metadata } from "next";

import {
  Geist,
  Geist_Mono,
  Noto_Sans,
  Playfair_Display,
} from "next/font/google";

import "./globals.css";

import { cn } from "@/lib/utils";

import { Toaster } from "sonner";

import { AuthProvider } from "@/components/providers/session-provider";

import { ThemeProvider } from "@/components/providers/theme-provider";

const playfairDisplayHeading =
  Playfair_Display({
    subsets: ["latin"],
    variable: "--font-heading",
  });

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CollegeHub",
  description:
    "AI-powered college recommendation platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        notoSans.variable,
        playfairDisplayHeading.variable
      )}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <AuthProvider>
            {children}

            <Toaster
              richColors
              position="top-right"
            />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}