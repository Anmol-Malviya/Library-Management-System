import type { Metadata } from "next";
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
  title: {
    default: "GPC Itarsi Library Management System",
    template: "%s | GPC Itarsi LMS",
  },
  description: "Official Library Management System for Government Polytechnic College (GPC) Itarsi. Access books, manage issues, and student resources online.",
  keywords: ["GPC Itarsi", "Library Management System", "Government Polytechnic College Itarsi", "GPC Itarsi Library", "LMS", "Itarsi Polytechnic", "MP Polytechnic Library"],
  authors: [{ name: "GPC Itarsi Admin" }],
  openGraph: {
    title: "GPC Itarsi Library Management System",
    description: "Official Library Management System for Government Polytechnic College (GPC) Itarsi.",
    url: "https://library-management-system-teal-delta.vercel.app",
    siteName: "GPC Itarsi LMS",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "YOUR_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE",
  }
};

import { Toaster } from "react-hot-toast";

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
      <body className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
