import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/data/northx";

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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://northxinteriors.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Best Interior & Exterior Designer in North Delhi | North-X Interior Exterior",
  icons: {
    icon: "/images/logo.png",
  },
  description:
    "North-X Interior Exterior delivers luxury minimalist with-material turnkey interiors, exterior facade elevations, and residential construction across North Delhi and all of Delhi NCR (South/West/East Delhi, Gurugram, Noida, Faridabad & Ghaziabad).",
  keywords: [
    "Best Interior Designer in North Delhi",
    "Best Exterior Designer in North Delhi",
    "Best Interior Designer in Delhi NCR",
    "With Material Turnkey Construction Delhi NCR",
    "Interior Designer Model Town Pitampura Rohini",
    "Exterior Facade Designer Delhi Gurugram Noida",
  ],
  openGraph: {
    title: "Best Interior & Exterior Designer in North Delhi | North-X",
    description:
      "Design-to-handover with-material turnkey residential interiors and architectural exterior facades in North Delhi.",
    type: "website",
    locale: "en_IN",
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
    url: siteUrl,
    telephone: "+91-70113-92986",
    email: BRAND.email,
    priceRange: "₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "House No. 16, Priyadarshini Vihar, Bhama Shah Marg, In Front of Guru Harkishan Public School",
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
      "Delhi NCR",
      "North Delhi",
      "Priyadarshini Vihar, Delhi",
      "Model Town, Delhi",
      "Pitampura, Delhi",
      "Rohini, Delhi",
      "Ashok Vihar, Delhi",
      "Shalimar Bagh, Delhi",
      "Civil Lines, Delhi",
      "South Delhi",
      "West Delhi",
      "East Delhi",
      "Gurugram, Haryana",
      "Noida, Uttar Pradesh",
      "Faridabad, Haryana",
      "Ghaziabad, Uttar Pradesh",
    ],
    sameAs: [BRAND.youtubeUrl, BRAND.googleMapsUrl],
  };

  return (
    <html lang="en" className={`${plusJakarta.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased bg-offwhite text-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
