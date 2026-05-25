import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

const siteUrl = "https://www.lesclesvibratoires.fr";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Les Clés Vibratoires | Numérologie en Haute-Savoie — Magnétisme & Tarologie",
    template: "%s | Les Clés Vibratoires",
  },
  description:
    "Numérologie stratégique®, magnétisme et tarologie en Haute-Savoie (Megève) avec Marie. Consultations à distance partout en France — Annecy, Chamonix, Sallanches, Cluses, Thonon, Évian.",
  keywords: [
    "numérologie",
    "numérologie Haute-Savoie",
    "numérologie Megève",
    "numérologie Annecy",
    "numérologie Chamonix",
    "numérologie stratégique",
    "magnétisme Haute-Savoie",
    "soins énergétiques Haute-Savoie",
    "psycho-tarot",
    "tarologie Haute-Savoie",
    "magnétiseur Haute-Savoie",
    "magnétiseur Megève",
    "développement personnel",
    "bien-être",
    "Haute-Savoie",
    "Megève",
    "Sallanches",
    "Cluses",
    "lesclesvibratoires",
  ],
  authors: [{ name: "Marie — Les Clés Vibratoires", url: siteUrl }],
  creator: "Marie — Les Clés Vibratoires",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    google: "KVoQRtjPiKQGrbUFz-z3U0qF1RbawqXR7B4-ddsn5o4",
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "manifest", url: "/favicon/site.webmanifest" },
    ],
  },
  openGraph: {
    title: "Les Clés Vibratoires | Numérologie en Haute-Savoie — Magnétisme & Tarologie",
    description:
      "Numérologie stratégique®, magnétisme et tarologie en Haute-Savoie (Megève). Consultations à distance partout en France.",
    url: siteUrl,
    siteName: "Les Clés Vibratoires",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Les Clés Vibratoires — Numérologie en Haute-Savoie",
    description:
      "Numérologie stratégique®, magnétisme et tarologie avec Marie en Haute-Savoie. Consultations à distance.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#business`,
      name: "Les Clés Vibratoires",
      description:
        "Cabinet de numérologie stratégique®, magnétisme et tarologie en Haute-Savoie. Consultations à distance partout en France.",
      url: siteUrl,
      image: `${siteUrl}/logo-test.png`,
      logo: `${siteUrl}/logo-test.png`,
      telephone: "",
      email: "lesclesvibratoires@gmail.com",
      priceRange: "€€",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Megève",
        addressRegion: "Haute-Savoie",
        postalCode: "74120",
        addressCountry: "FR",
      },
      areaServed: [
        { "@type": "AdministrativeArea", name: "Haute-Savoie" },
        { "@type": "City", name: "Megève" },
        { "@type": "City", name: "Annecy" },
        { "@type": "City", name: "Chamonix" },
        { "@type": "City", name: "Sallanches" },
        { "@type": "City", name: "Cluses" },
        { "@type": "City", name: "Thonon-les-Bains" },
        { "@type": "City", name: "Évian-les-Bains" },
        { "@type": "City", name: "Saint-Gervais-les-Bains" },
        { "@type": "Country", name: "France" },
      ],
      sameAs: ["https://instagram.com/lesclesvibratoires"],
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#marie`,
      name: "Marie",
      jobTitle: "Numérologue stratégique, magnétiseuse & tarologue",
      worksFor: { "@id": `${siteUrl}/#business` },
      url: `${siteUrl}/a-propos`,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Les Clés Vibratoires",
      inLanguage: "fr-FR",
      publisher: { "@id": `${siteUrl}/#business` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${cormorant.variable} ${lato.variable} antialiased bg-[#FDFBF8] overflow-x-hidden`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="overflow-x-hidden">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
