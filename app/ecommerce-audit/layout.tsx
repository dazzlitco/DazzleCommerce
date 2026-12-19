import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ogDefaultImages } from "@/components/ogImage";

// Route-level metadata wrapper: page.tsx is a client component, so it cannot
// export `metadata` itself. Title/description/canonical/OG/Twitter are the
// live page's, from clone-plan/ecommerce-audit-extraction.md. Child routes (if any) export
// their own metadata, which overrides this for their own pages.
export const metadata: Metadata = {
  title: "Free eCommerce Audit: Store, SEO, Ads & CRO | Dazzle",
  description:
    "A free eCommerce audit across store experience, SEO, paid media, conversion, retention and marketplaces, with a ranked list of what to fix first.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-audit/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-audit/",
    siteName: "Dazzle Commerce",
    title: "Free eCommerce Audit: Store, SEO, Ads & CRO | Dazzle",
    description:
      "A free eCommerce audit across store experience, SEO, paid media, conversion, retention and marketplaces, with a ranked list of what to fix first.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free eCommerce Audit: Store, SEO, Ads & CRO | Dazzle",
    description:
      "A free eCommerce audit across store experience, SEO, paid media, conversion, retention and marketplaces, with a ranked list of what to fix first.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

export default function EcommerceAuditLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
