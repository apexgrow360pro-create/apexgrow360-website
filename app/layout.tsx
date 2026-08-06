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
    default: "ApexGrow360 | Digital Marketing Agency",
    template: "%s | ApexGrow360",
  },
  description: "ApexGrow360 helps premium appointment-based businesses generate predictable revenue through Google Ads, Meta Ads, SEO, Website Design, and more.",
  openGraph: {
    title: "ApexGrow360 | Digital Marketing Agency",
    description: "Generate predictable revenue with ApexGrow360.",
    url: "https://apexgrow360.com",
    siteName: "ApexGrow360",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ApexGrow360 | Digital Marketing Agency",
    description: "Generate predictable revenue with ApexGrow360.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">{children}</body>
    </html>
  );
}
