import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Providers from "@/components/Providers";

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

export const metadata: Metadata = {
  title: "HHMATRICS | Building Digital Experiences That Grow Businesses",
  description: "HHMATRICS is a premium full-service digital agency helping businesses scale. We specialize in Web Development, Mobile Apps, 3D Digital Experiences, Custom Software, UI/UX Design, and Tech Consulting.",
  keywords: [
    "Digital Agency",
    "Web Development Surat",
    "App Development India",
    "3D Digital Experiences",
    "Custom Software Developer",
    "UI/UX Design Studio",
    "Tech Consulting Surat",
    "HHMATRICS",
    "SaaS design",
    "Next.js agency",
  ],
  authors: [{ name: "HHMATRICS", url: "https://www.hhmatrics.com" }],
  viewport: "width=device-width, initial-scale=1.0",
  robots: "index, follow",
  openGraph: {
    title: "HHMATRICS | Building Digital Experiences That Grow Businesses",
    description: "Premium Web Development, Mobile Apps, 3D Digital Experiences, Custom Business Software, UI/UX Design, and Tech Consulting.",
    url: "https://www.hhmatrics.com",
    siteName: "HHMATRICS",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HHMATRICS | Digital Experiences That Grow Businesses",
    description: "High-end development and design services tailored for modern brands.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} font-body bg-radial-dark text-slate-100 antialiased overflow-x-hidden`}
      >
        <Providers>
          <SmoothScroll />
          {children}
        </Providers>
      </body>
    </html>
  );
}
