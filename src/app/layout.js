import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/JsonLd";
import { business, siteUrl as canonicalSiteUrl } from "@/data/business";
import "./globals.css";

const siteUrl = "https://reisenplanet.com/";

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Planet Treks Pvt. Ltd | Nepal Travel & Trekking Agency",
    template: "%s | Planet Treks Pvt. Ltd",
  },

  description:
    "Planet Treks Pvt. Ltd is a Nepal-based travel agency offering trekking adventures, Nepal tour packages, cultural tours, pilgrimage tours, and customized travel experiences.",

  keywords: [
    "Planet Treks",
    "Nepal travel agency",
    "Nepal trekking agency",
    "Nepal tour packages",
    "Nepal trekking packages",
    "Kathmandu tour",
    "Pokhara tour",
    "Chitwan tour",
    "Lumbini tour",
    "Muktinath tour",
    "Buddhist pilgrimage tour Nepal",
  ],

  authors: [{ name: "Planet Treks Pvt. Ltd" }],
  creator: "Planet Treks Pvt. Ltd",
  publisher: "Planet Treks Pvt. Ltd",

  alternates: {
    canonical: siteUrl,
  },

  openGraph: {
    title: "Planet Treks Pvt. Ltd | Nepal Travel & Trekking Agency",
    description:
      "Explore Nepal trekking, tours, pilgrimage trips, cultural journeys, and customized travel packages with Planet Treks Pvt. Ltd.",
    url: siteUrl,
    siteName: "Planet Treks Pvt. Ltd",
    images: [
      {
        url: "/images/logo.svg",
        width: 1200,
        height: 630,
        alt: "Planet Treks Pvt. Ltd Nepal Travel Agency",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Planet Treks Pvt. Ltd | Nepal Travel & Trekking Agency",
    description:
      "Nepal travel and trekking agency offering tours, treks, pilgrimage trips, and customized travel packages.",
    images: ["/images/logo.svg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: business.name,
  alternateName: business.alternateName,
  url: business.url,
  logo: business.logo,
  image: `${canonicalSiteUrl}/images/hero.jpg`,
  description:
    "Planet Treks Pvt. Ltd is a Nepal-based travel agency offering trekking adventures, Nepal tour packages, cultural tours, pilgrimage tours, and customized travel experiences.",
  email: business.email,
  telephone: business.telephone,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    ...business.address,
  },
  areaServed: {
    "@type": "Country",
    name: "Nepal",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={organizationSchema} />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}