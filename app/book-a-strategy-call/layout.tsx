import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ogDefaultImages } from "@/components/ogImage";

// Route-level metadata wrapper: page.tsx is a client component, so it cannot
// export `metadata` itself. Title/description/canonical/OG/Twitter are the
// live page's, from clone-plan/book-a-strategy-call-extraction.md. Child routes (if any) export
// their own metadata, which overrides this for their own pages.
export const metadata: Metadata = {
  title: "Book a Strategy Call | Dazzle Commerce",
  description:
    "Thirty minutes with an eCommerce strategist about your constraint. No deck, no discovery questionnaire, and no obligation to go any further.",
  alternates: { canonical: "https://dazzlecommerce.com/book-a-strategy-call/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/book-a-strategy-call/",
    siteName: "Dazzle Commerce",
    title: "Book a Strategy Call | Dazzle Commerce",
    description:
      "Thirty minutes with an eCommerce strategist about your constraint. No deck, no discovery questionnaire, and no obligation to go any further.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Strategy Call | Dazzle Commerce",
    description:
      "Thirty minutes with an eCommerce strategist about your constraint. No deck, no discovery questionnaire, and no obligation to go any further.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

export default function BookStrategyCallLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
