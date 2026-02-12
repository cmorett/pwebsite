import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const displayFont = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bodyFont = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const monoFont = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Carlos Morett | AI for Water, Physics, and Social Impact",
  description:
    "Carlos Morett is building AI-driven water infrastructure solutions through Tlaloc while advancing detector and particle research at UNAM.",
  applicationName: "Carlos Morett",
  openGraph: {
    title: "Carlos Morett | AI for Water, Physics, and Social Impact",
    description:
      "Research, entrepreneurship, and youth-led leadership focused on water resilience, physics, and social impact.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/carlos-presentation-un.jpg",
        width: 1280,
        height: 853,
        alt: "Carlos Morett speaking at an international event",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Carlos Morett | AI for Water, Physics, and Social Impact",
    description:
      "AI for water infrastructure, physics research, and youth-led public impact.",
    images: ["/images/carlos-presentation-un.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
        {children}
      </body>
    </html>
  );
}
