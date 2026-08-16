import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Providers from "@/components/Providers";
import Script from "next/script";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "HHMATRICS | Top Web, App & UI/UX Developers in Surat",
  description: "Looking for the best website, mobile app, and UI/UX developers in Surat? HHMATRICS is a premium digital agency delivering high-performance software, 3D experiences, and tech consulting.",
  keywords: [
    "Website developers in Surat",
    "Best UI/UX designers in Surat",
    "Mobile app development company Surat",
    "Custom software developers Surat",
    "Digital agency Surat",
    "Next.js developers Surat",
    "Web Development Surat",
    "App Development India",
    "Tech Consulting Surat",
    "HHMATRICS"
  ],
  authors: [{ name: "HHMATRICS", url: "https://www.hhmatrics.online" }],
  robots: "index, follow",
  openGraph: {
    title: "HHMATRICS | Top Web, App & UI/UX Developers in Surat",
    description: "Looking for the best website, mobile app, and UI/UX developers in Surat? HHMATRICS is a premium digital agency.",
    url: "https://www.hhmatrics.online",
    siteName: "HHMATRICS",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HHMATRICS | Top Developers in Surat",
    description: "High-end software development and UI/UX design services in Surat.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

import CustomCursor from "@/components/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <Script id="json-ld" type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "name": "HHMATRICS",
            "image": "https://www.hhmatrics.online/banner%20(1)-Photoroom.png",
            "url": "https://www.hhmatrics.online",
            "telephone": "+91-0000000000",
            "priceRange": "$$",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Surat",
              "addressRegion": "GJ",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 21.1702,
              "longitude": 72.8311
            },
            "description": "Premium website, mobile app, and UI/UX developers based in Surat.",
            "serviceArea": {
              "@type": "City",
              "name": "Surat"
            }
          })
        }} />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} font-body bg-brand-dark text-white antialiased`}
      >
        <Providers>
          <SmoothScroll />
          <CustomCursor />
          {children}
        </Providers>
      </body>
    </html>
  );
}
