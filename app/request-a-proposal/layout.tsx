import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ogDefaultImages } from "@/components/ogImage";

// Route-level metadata wrapper: page.tsx is a client component, so it cannot
// export `metadata` itself. Title/description/canonical/OG/Twitter are the
// live page's, from clone-plan/request-a-proposal-extraction.md. Child routes (if any) export
// their own metadata, which overrides this for their own pages.
export const metadata: Metadata = {
  title: "Request a Proposal | Dazzle Commerce",
  description:
    "Ask for a scoped eCommerce proposal: what it contains, what we need from you, how long it takes, and when requesting one is premature.",
  alternates: { canonical: "https://dazzlecommerce.com/request-a-proposal/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/request-a-proposal/",
    siteName: "Dazzle Commerce",
    title: "Request a Proposal | Dazzle Commerce",
    description:
      "Ask for a scoped eCommerce proposal: what it contains, what we need from you, how long it takes, and when requesting one is premature.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Request a Proposal | Dazzle Commerce",
    description:
      "Ask for a scoped eCommerce proposal: what it contains, what we need from you, how long it takes, and when requesting one is premature.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

export default function RequestProposalLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
