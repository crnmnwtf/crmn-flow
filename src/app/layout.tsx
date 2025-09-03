import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AIAssistant } from "@/components/ai-assistant/AIAssistant";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CRNMN Business Management System",
  description: "Comprehensive business management system for CRNMN corn dessert business",
  keywords: ["CRNMN", "Business Management", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "React"],
  authors: [{ name: "CRNMN Team" }],
  openGraph: {
    title: "CRNMN Business Management System",
    description: "Comprehensive business management system for CRNMN corn dessert business",
    url: "https://crnmn.com",
    siteName: "CRNMN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CRNMN Business Management System",
    description: "Comprehensive business management system for CRNMN corn dessert business",
  },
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
        {children}
        <Toaster />
        <AIAssistant />
      </body>
    </html>
  );
}
