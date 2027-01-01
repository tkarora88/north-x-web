import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { BRAND } from "@/data/northx";
import { safeJsonLd, SITE_URL } from "@/lib/seo";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Front Elevation & Interior Contractor North Delhi | North-X",
  icons: {
    icon: "/images/logo.png",
  },
  description:
    "Best front elevation contractor & interior designer in North Delhi, Model Town, Noida & Gurgaon. HPL/ACP cladding, WPC louvers & turnkey interiors.",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "8vdYjfXjIQElxbENBeppFa2J7XOf7FXEahOB3AiKZoo",
  },
  keywords: [
    "Best Interior Designer in North Delhi",
    "Best Interior Designer in Delhi",
    "Best Interior Designer in Model Town",
    "Best Front Elevation Contractor in North Delhi",
    "Best Front Elevation Contractor in Delhi",
    "Best Front Elevation Contractor in Model Town",
    "Aluminium Louvers in Front Elevation",
    "ACP Sheet Installation",
    "ACP Sheet Contractor",
    "HPL Sheet Installation",
    "PVC Panel Installation Service",
    "Charcoal Panel Installation Service",
    "Builder Floor Front Elevation Design North Delhi",
    "WPC Exterior Louvers Installation in Delhi",
    "UV Marble Sheet Installation in Delhi",
    "Glass Railing Contractor Delhi",
  ],
  openGraph: {
    title: "Front Elevation & Interior Contractor North Delhi | North-X",
    description:
      "Best front elevation contractor & interior designer in North Delhi, Model Town, Noida & Gurgaon — HPL/ACP cladding, WPC louvers & turnkey interiors.",
    url: SITE_URL,
    siteName: "North-X Exterior and Interior",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/gbp-villa-hpl-facade.jpg",
        width: 1200,
        height: 630,
        alt: "North-X Exterior and Interior Front Elevation Project in North Delhi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Front Elevation & Interior Contractor North Delhi | North-X",
    description:
      "Best front elevation contractor & interior designer in North Delhi, Model Town, Noida & Gurgaon — HPL/ACP/WPC elevations & turnkey interiors.",
    images: ["/images/gbp-villa-hpl-facade.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "InteriorDesigner"],
    name: BRAND.name,
    url: SITE_URL,
    foundingDate: String(BRAND.foundingYear),
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/images/gbp-villa-hpl-facade.jpg`,
    telephone: "+91-70113-92986",
    email: BRAND.email,
    priceRange: "₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "House No. 17, Priyadarshini Vihar, Bhama Shah Marg, In Front of Guru Harkishan Public School",
      addressLocality: "Delhi",
      addressRegion: "DL",
      postalCode: "110009",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BRAND.geo.latitude,
      longitude: BRAND.geo.longitude,
    },
    hasMap: BRAND.googleMapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BRAND.googleRating,
      reviewCount: BRAND.googleReviewCount,
    },
    areaServed: [
      "North Delhi",
      "West Delhi",
      "Priyadarshini Vihar, Delhi",
      "Model Town, Delhi",
      "Pitampura, Delhi",
      "Rohini, Delhi",
      "Ashok Vihar, Delhi",
      "Shalimar Bagh, Delhi",
      "Civil Lines, Delhi",
      "Punjabi Bagh, Delhi",
      "Paschim Vihar, Delhi",
      "Gurugram (Gurgaon), Delhi NCR",
      "Noida, Delhi NCR",
      "Delhi NCR",
    ],
    sameAs: [
      BRAND.instagramUrl,
      BRAND.youtubeUrl,
      BRAND.googleMapsUrl,
      BRAND.houzzUrl,
      BRAND.indiamartUrl,
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "North-X Exterior Front Elevation, Turnkey & Interior Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Exterior Front Elevation Design & Cladding (ACP, HPL, WPC & Aluminium Louvers)" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Full With-Material Turnkey Construction & Renovation" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Turnkey Home Interiors (With Material)" } },
      ],
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND.name,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: {
      "@type": "Organization",
      name: BRAND.name,
      url: SITE_URL,
    },
  };

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Tarun Kumar",
    jobTitle: "Founder & Principal Designer",
    worksFor: {
      "@type": "Organization",
      name: BRAND.name,
      url: SITE_URL,
    },
    sameAs: [BRAND.houzzUrl],
  };

  const rawGaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const gaId = rawGaId && /^(G|AW|GT)-[A-Z0-9-]+$/.test(rawGaId) ? rawGaId : undefined;

  return (
    <html lang="en" className={`${plusJakarta.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased bg-offwhite text-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(personJsonLd) }}
        />
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics-ga4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(gaId)}, { page_path: window.location.pathname });`}
            </Script>
          </>
        ) : null}
        {children}
        <Analytics />
      </body>
    </html>
  );
}
