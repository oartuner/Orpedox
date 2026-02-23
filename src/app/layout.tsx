import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const siteUrl = "https://orpedox.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Orpedox | Medikal Visco Yastık & Ortopedik Çözümler",
    template: "%s | Orpedox",
  },
  description:
    "Türkiye'nin önde gelen %100 gerçek visco medikal yastık ve ortopedik destek ürünleri üreticisi. 500+ kurumsal müşteri, 15+ yıl deneyim. Hastane, otel ve klinikler için B2B tedarik.",
  keywords: [
    "visco yastık", "ortopedik yastık", "medikal yastık", "kurumsal tedarik",
    "B2B visco", "hastane yastığı", "otel yastığı", "CPAP yastığı",
    "Orpedox", "boyun yastığı", "jel yastık", "visco marka Türkiye",
  ],
  authors: [{ name: "Orpedox" }],
  creator: "Orpedox Poliüretan Sünger San. Tic. Ltd. Şti.",
  publisher: "Orpedox",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: siteUrl,
    siteName: "Orpedox",
    title: "Orpedox | Medikal Visco Yastık & Ortopedik Çözümler",
    description:
      "%100 gerçek visco ile üretilmiş medikal ortopedik yastıklar. 500+ kurumsal müşteri. Kurumsal B2B tedarik için hemen teklif alın.",
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Orpedox Premium Medikal Visco Yastık",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Orpedox | Medikal Visco Yastık",
    description: "%100 gerçek visco medikal yastık. Kurumsal B2B tedarik için teklif alın.",
    images: ["/og-image.webp"],
  },
  other: {
    "theme-color": "#1B2956",
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Orpedox",
  legalName: "Orpedox Poliüretan Sünger San. Tic. Ltd. Şti.",
  url: siteUrl,
  logo: `${siteUrl}/mainlogo.png`,
  description:
    "Türkiye'nin önde gelen %100 gerçek visco medikal yastık ve ortopedik destek ürünleri üreticisi.",
  foundingDate: "2010",
  areaServed: "TR",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    availableLanguage: "Turkish",
  },
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased flex flex-col min-h-screen`}
        style={{ fontFamily: "var(--font-inter), sans-serif" }}
      >
        <Script
          id="org-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}

