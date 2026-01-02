import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./style.css";
import Script from "next/script";
import { structuredData } from "./structured-data";

const poppins = Poppins({
  weight: ['300', '400', '500', '600'],
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: "vCard - Personal Portfolio | Web Developer & UI/UX Designer",
    template: "%s | vCard Portfolio"
  },
  description: "Professional web developer and UI/UX designer portfolio. Showcasing creative projects, resume, blog posts and contact information. Specialized in modern web development, mobile apps and responsive design.",
  keywords: ["web developer", "UI/UX designer", "portfolio", "web design", "frontend developer", "react developer", "next.js", "javascript", "typescript"],
  authors: [{ name: "Richard Hanrick" }],
  creator: "Richard Hanrick",
  publisher: "Richard Hanrick",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://your-domain.com'),
  openGraph: {
    title: "vCard - Personal Portfolio | Web Developer & UI/UX Designer",
    description: "Professional web developer and UI/UX designer portfolio showcasing creative projects and skills.",
    url: 'https://your-domain.com',
    siteName: 'vCard Portfolio',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'vCard Portfolio Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "vCard - Personal Portfolio | Web Developer",
    description: "Professional web developer and UI/UX designer portfolio.",
    images: ['/images/og-image.jpg'],
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="shortcut icon" href="/images/logo.ico" type="image/x-icon" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="canonical" href="https://your-domain.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#1e1e1f" />
      </head>
      <body className={poppins.className}>
        {children}

        {/* Structured Data for SEO */}
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        {/* Ionicons */}
        <Script
          strategy="beforeInteractive"
          src="https://unpkg.com/ionicons@5.5.2/dist/ionicons/ionicons.esm.js"
        />
        <Script
          strategy="beforeInteractive"
          src="https://unpkg.com/ionicons@5.5.2/dist/ionicons/ionicons.js"
        />
      </body>
    </html>
  );
}
