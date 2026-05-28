import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import GoogleAnalytics from "@/components/GoogleAnalytics";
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
  title: "Explain It Like I'm in 5th Grade | AI Topic Explainer",
  description:
    "Break down any topic into simple 5th-grade explanations with helpful analogies. Powered by OpenAI.",
  keywords: [
    "5th grade explainer",
    "AI education",
    "simple explanations",
    "analogies for kids",
    "learn anything",
  ],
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
      <body className="min-h-full flex flex-col font-sans">
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
