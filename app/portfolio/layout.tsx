import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ogDefaultImages } from "@/components/ogImage";

// Route-level metadata wrapper: page.tsx is a client component, so it cannot
// export `metadata` itself. Title/description/canonical/OG/Twitter are the
// live page's, from clone-plan/portfolio-extraction.md. Child routes (if any) export
// their own metadata, which overrides this for their own pages.
export const metadata: Metadata = {
  title: "eCommerce Portfolio & Client Work | Dazzle Commerce",
  description:
    "Twelve eCommerce engagements across Shopify, Amazon, Walmart and BigCommerce, with the baseline, the work shipped and the measured results for each project.",
  alternates: { canonical: "https://dazzlecommerce.com/portfolio/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/portfolio/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Portfolio & Client Work | Dazzle Commerce",
    description:
      "Twelve eCommerce engagements across Shopify, Amazon, Walmart and BigCommerce, with the baseline, the work shipped and the measured results for each project.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Portfolio & Client Work | Dazzle Commerce",
    description:
      "Twelve eCommerce engagements across Shopify, Amazon, Walmart and BigCommerce, with the baseline, the work shipped and the measured results for each project.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
