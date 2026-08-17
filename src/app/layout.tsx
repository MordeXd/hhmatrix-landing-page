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
  metadataBase: new URL("https://www.hhmatrics.online"),
  title: {
    default: "HHMATRICS | Top Web, App & UI/UX Developers in Surat",
    template: "%s | HHMATRICS",
  },
  description: "Looking for the best website, mobile app, and UI/UX developers in Surat? HHMATRICS is a premium digital agency delivering high-performance software, 3D experiences, and tech consulting.",
  keywords: [
    // Brand
    "HHMATRICS", "HHMatrics Surat", "HH Matrics",
    
    // Core Services (Local - Surat)
    "Best website developers in Surat", "Top mobile app development company Surat", 
    "Best UI/UX designers in Surat", "Custom software developers Surat", 
    "Digital marketing agency Surat", "Ecommerce website development Surat",
    "Next.js developers Surat", "React Native developers Surat",
    "Software Company Surat", "IT Company in Surat",
    
    // Core Services (National - India)
    "Top web development company in India", "Hire Next.js developers India",
    "Premium UI/UX agency India", "Bespoke software development India",
    "Top app developers in India",
    
    // Niche & Modern Tech
    "3D Web Design Surat", "WebGL developers India", "Framer Motion experts",
    "Web3 developers Surat", "Fintech app developers", "SaaS development agency",
    "Enterprise ERP developers Surat",
    
    // User Intents
    "Looking for web developer in Surat", "Hire best UI UX designer", 
    "How to build an app for my business in Surat", "Surat top IT agencies"
  ],
  authors: [{ name: "HHMATRICS", url: "https://www.hhmatrics.online" }],
  creator: "HHMATRICS",
  publisher: "HHMATRICS",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hhmatrics.online",
    title: "HHMATRICS | Top Web, App & UI/UX Developers in Surat",
    description: "Partner with Surat's leading digital agency. We engineer high-performance web applications, native mobile apps, and stunning 3D UI/UX experiences.",
    siteName: "HHMATRICS",
    images: [
      {
        url: "https://www.hhmatrics.online/banner%20(1)-Photoroom.png",
        width: 1200,
        height: 630,
        alt: "HHMATRICS Digital Agency - Web, App and UI/UX Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HHMATRICS | Top Developers in Surat",
    description: "High-end software development and UI/UX design services in Surat.",
    images: ["https://www.hhmatrics.online/banner%20(1)-Photoroom.png"],
    creator: "@hhmatrics",
  },
  alternates: {
    canonical: "https://www.hhmatrics.online",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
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
            "telephone": "+918141444155",
            "priceRange": "$$$",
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
            "description": "HHMATRICS is Surat's top digital agency specializing in premium Web Development, Native Mobile Apps (iOS/Android), custom SaaS Software, and interactive 3D UI/UX design.",
            "serviceArea": {
              "@type": "City",
              "name": "Surat"
            },
            "sameAs": [
              "https://www.instagram.com/hhmatrics",
              "https://www.linkedin.com/company/hhmatrics",
              "https://twitter.com/hhmatrics"
            ],
            "knowsAbout": [
              "Web Development", "Mobile App Development", "UI/UX Design", "Next.js", "React Native", "Software Engineering", "3D WebGL", "Search Engine Optimization"
            ]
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
