import type { Metadata, Viewport } from "next";
import "./globals.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RegisterModal from "../components/RegisterModal";
import OfficialLinks from "../components/OfficialLinks";
import RelatedPlatforms from "../components/RelatedPlatforms";
import StructuredData from "../components/StructuredData";
import { ogDefaultImages } from "../components/ogImage";

export const viewport: Viewport = {
  themeColor: "#091325",
};

export const metadata: Metadata = {
  title: "eCommerce Agency: Management & Marketing | Dazzle Commerce",
  description:
    "Dazzle Commerce is a full-service eCommerce agency for consumer brands selling direct and on marketplaces. SEO, paid media, CRO, retention and development.",
  metadataBase: new URL("https://dazzlecommerce.com"),
  alternates: { canonical: "https://dazzlecommerce.com/" },
  openGraph: {
    // Homepage / fallback only: a page defining its own openGraph
    // replaces this block entirely, so pages reference ogDefaultImages
    // themselves (see components/ogImage.ts).
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Agency: Management & Marketing | Dazzle Commerce",
    description:
      "Dazzle Commerce is a full-service eCommerce agency for consumer brands selling direct and on marketplaces. SEO, paid media, CRO, retention and development.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Agency: Management & Marketing | Dazzle Commerce",
    description:
      "Dazzle Commerce is a full-service eCommerce agency for consumer brands selling direct and on marketplaces. SEO, paid media, CRO, retention and development.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* Google tag GT-KTPLL7DG (same tag as the live WordPress site),
            loaded only on the production hostname so preview traffic on
            dazzlecommerce.pages.dev / localhost never pollutes analytics. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var h=location.hostname;if(h!=="dazzlecommerce.com"&&h!=="www.dazzlecommerce.com")return;var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=GT-KTPLL7DG";document.head.appendChild(s);window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag("js",new Date());gtag("config","GT-KTPLL7DG");})();`,
          }}
        />
        {/* JSON-LD: Organization sitewide, plus Service + BreadcrumbList
            on the 484 platform pages (FAQPage comes from FaqAccordion). */}
        <StructuredData />
        <a href="#content" className="skip-link screen-reader-text">
          Skip to content
        </a>
        <Header />
        <main id="content">
          {children}
          {/* Contextual internal links (related platforms + services) on
              the 484 platform pages; nothing on other routes. Internal
              next steps come before the external official links. */}
          <RelatedPlatforms />
          {/* Official external links for platform pages; renders nothing
              on routes with no entry in components/officialLinksData.ts. */}
          <OfficialLinks />
        </main>
        <Footer />
        <RegisterModal />
      </body>
    </html>
  );
}
