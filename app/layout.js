import "./globals.css";
import { Jost, Cormorant_Garamond } from "next/font/google";
import Header from "./Header";
import Footer from "./Footer";
import { CurrencyProvider } from "./currency";
import { SITE_URL, SITE_NAME, SITE_KEYWORDS } from "./seo";
import { CONTACT, SHOP_URL } from "./catalog";

const jost = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-jost" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-serif" });

const DESC =
  "Handmade Kashmiri chain-stitch rugs, embroidered cushion covers and pashmina shawls, made by artisans and shipped worldwide. Shop handmade rugs, handmade cushions and cushion covers. Custom sizes and designs on request.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Thread and Design Art | Handmade Kashmiri Rugs, Cushions, Cushion Covers & Pashmina",
    template: "%s | Thread and Design Art",
  },
  description: DESC,
  keywords: SITE_KEYWORDS,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Thread and Design Art | Handmade Kashmiri Rugs, Cushion Covers & Pashmina",
    description: DESC,
    url: "/",
    images: [{ url: "/images/navy-hallway.jpg", alt: "Handmade Kashmiri chain-stitch rug" }],
  },
  twitter: { card: "summary_large_image" },
  other: { "p:domain_verify": "0e41076d582b453cc4dbe29121a66318" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: SITE_NAME,
      url: SITE_URL,
      description: DESC,
      email: CONTACT.email,
      telephone: CONTACT.phone,
      foundingDate: "1998",
      areaServed: "Worldwide",
      sameAs: [CONTACT.instagram, SHOP_URL, "https://in.pinterest.com/Threadandesignart/"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#org` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jost.variable} ${serif.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <CurrencyProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CurrencyProvider>
      </body>
    </html>
  );
}
